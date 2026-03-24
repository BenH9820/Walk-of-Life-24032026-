-- Create enums for the master contacts system
CREATE TYPE public.relationship_type AS ENUM ('family', 'friend', 'donor', 'healthcare', 'partner', 'volunteer', 'vendor', 'church', 'foundation', 'network', 'other');
CREATE TYPE public.source_system AS ENUM ('outlook', 'google_contacts', 'linkedin', 'excel_manual', 'church_list', 'foundation_list', 'other');
CREATE TYPE public.consent_status AS ENUM ('unknown', 'pending', 'consented', 'not_consented');
CREATE TYPE public.donor_status AS ENUM ('prospect', 'active', 'lapsed', 'major', 'legacy', 'not_a_donor');
CREATE TYPE public.giving_capacity AS ENUM ('low', 'medium', 'high', 'major');
CREATE TYPE public.engagement_level AS ENUM ('low', 'medium', 'high', 'champion');

-- Create master_contacts table
CREATE TABLE public.master_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT,
  last_name TEXT,
  full_name TEXT NOT NULL,
  email_primary TEXT,
  email_secondary TEXT,
  phone_mobile TEXT,
  phone_other TEXT,
  country TEXT,
  city TEXT,
  organization_name TEXT,
  job_title TEXT,
  relationship_type relationship_type DEFAULT 'other',
  source_system source_system DEFAULT 'other',
  source_file_name TEXT,
  linkedin_url TEXT,
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  consent_status consent_status DEFAULT 'unknown',
  is_active BOOLEAN DEFAULT true,
  is_duplicate_of UUID REFERENCES public.master_contacts(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create donor_profiles table linked to master_contacts
CREATE TABLE public.donor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID NOT NULL REFERENCES public.master_contacts(id) ON DELETE CASCADE,
  donor_status donor_status DEFAULT 'prospect',
  giving_capacity_estimate giving_capacity DEFAULT 'medium',
  engagement_level engagement_level DEFAULT 'low',
  last_contact_date DATE,
  preferred_channel TEXT,
  preferred_language TEXT DEFAULT 'en',
  connection_strength INTEGER DEFAULT 3 CHECK (connection_strength >= 1 AND connection_strength <= 5),
  connection_source TEXT,
  areas_of_interest TEXT[],
  notes_development TEXT,
  last_donation_date DATE,
  lifetime_giving_amount NUMERIC DEFAULT 0,
  donor_score NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(contact_id)
);

-- Create import_logs table for tracking imports
CREATE TABLE public.import_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_system source_system,
  source_description TEXT,
  file_name TEXT,
  records_total INTEGER DEFAULT 0,
  records_created INTEGER DEFAULT 0,
  records_updated INTEGER DEFAULT 0,
  records_skipped INTEGER DEFAULT 0,
  records_duplicates INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',
  error_message TEXT,
  imported_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ
);

-- Create column_mapping_templates table for saving reusable mappings
CREATE TABLE public.column_mapping_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  source_system source_system,
  mapping JSONB NOT NULL,
  is_default BOOLEAN DEFAULT false,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create sync_logs table for future API integration
CREATE TABLE public.sync_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sync_type TEXT NOT NULL,
  triggered_by UUID REFERENCES auth.users(id),
  triggered_at TIMESTAMPTZ DEFAULT now(),
  status TEXT DEFAULT 'pending',
  records_count INTEGER DEFAULT 0,
  error_message TEXT,
  details JSONB
);

-- Enable RLS on all tables
ALTER TABLE public.master_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.import_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.column_mapping_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sync_logs ENABLE ROW LEVEL SECURITY;

-- RLS policies for master_contacts
CREATE POLICY "Staff can view all contacts" ON public.master_contacts
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert contacts" ON public.master_contacts
  FOR INSERT WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update contacts" ON public.master_contacts
  FOR UPDATE USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete contacts" ON public.master_contacts
  FOR DELETE USING (is_staff(auth.uid()));

-- RLS policies for donor_profiles
CREATE POLICY "Staff can view all donor profiles" ON public.donor_profiles
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert donor profiles" ON public.donor_profiles
  FOR INSERT WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update donor profiles" ON public.donor_profiles
  FOR UPDATE USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete donor profiles" ON public.donor_profiles
  FOR DELETE USING (is_staff(auth.uid()));

-- RLS policies for import_logs
CREATE POLICY "Staff can view import logs" ON public.import_logs
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert import logs" ON public.import_logs
  FOR INSERT WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update import logs" ON public.import_logs
  FOR UPDATE USING (is_staff(auth.uid()));

-- RLS policies for column_mapping_templates
CREATE POLICY "Staff can view mapping templates" ON public.column_mapping_templates
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Staff can manage mapping templates" ON public.column_mapping_templates
  FOR ALL USING (is_staff(auth.uid()));

-- RLS policies for sync_logs
CREATE POLICY "Staff can view sync logs" ON public.sync_logs
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert sync logs" ON public.sync_logs
  FOR INSERT WITH CHECK (is_staff(auth.uid()));

-- Create function to calculate donor score
CREATE OR REPLACE FUNCTION public.calculate_donor_score()
RETURNS TRIGGER AS $$
DECLARE
  capacity_score INTEGER;
  engagement_score INTEGER;
  status_score INTEGER;
BEGIN
  -- Map giving_capacity to numeric
  capacity_score := CASE NEW.giving_capacity_estimate
    WHEN 'low' THEN 1
    WHEN 'medium' THEN 2
    WHEN 'high' THEN 3
    WHEN 'major' THEN 4
    ELSE 1
  END;
  
  -- Map engagement_level to numeric
  engagement_score := CASE NEW.engagement_level
    WHEN 'low' THEN 1
    WHEN 'medium' THEN 2
    WHEN 'high' THEN 3
    WHEN 'champion' THEN 4
    ELSE 1
  END;
  
  -- Map donor_status to numeric
  status_score := CASE NEW.donor_status
    WHEN 'not_a_donor' THEN 0
    WHEN 'lapsed' THEN 0
    WHEN 'prospect' THEN 1
    WHEN 'active' THEN 2
    WHEN 'major' THEN 3
    WHEN 'legacy' THEN 4
    ELSE 0
  END;
  
  -- Calculate score: 2*capacity + 2*engagement + 1*connection_strength + 1*status
  NEW.donor_score := (2 * capacity_score) + (2 * engagement_score) + COALESCE(NEW.connection_strength, 3) + status_score;
  NEW.updated_at := now();
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger to auto-calculate donor score
CREATE TRIGGER calculate_donor_score_trigger
  BEFORE INSERT OR UPDATE ON public.donor_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.calculate_donor_score();

-- Create trigger to update updated_at on master_contacts
CREATE TRIGGER update_master_contacts_updated_at
  BEFORE UPDATE ON public.master_contacts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create indexes for performance
CREATE INDEX idx_master_contacts_email ON public.master_contacts(email_primary);
CREATE INDEX idx_master_contacts_full_name ON public.master_contacts(full_name);
CREATE INDEX idx_master_contacts_organization ON public.master_contacts(organization_name);
CREATE INDEX idx_master_contacts_source ON public.master_contacts(source_system);
CREATE INDEX idx_master_contacts_active ON public.master_contacts(is_active);
CREATE INDEX idx_donor_profiles_contact ON public.donor_profiles(contact_id);
CREATE INDEX idx_donor_profiles_score ON public.donor_profiles(donor_score DESC);
CREATE INDEX idx_donor_profiles_status ON public.donor_profiles(donor_status);

-- Insert default LinkedIn mapping template
INSERT INTO public.column_mapping_templates (name, source_system, mapping, is_default) VALUES
('LinkedIn Connections', 'linkedin', '{"First Name": "first_name", "Last Name": "last_name", "Email Address": "email_primary", "Company": "organization_name", "Position": "job_title", "Connected On": "notes", "URL": "linkedin_url"}', true),
('Outlook Contacts', 'outlook', '{"First Name": "first_name", "Last Name": "last_name", "E-mail Address": "email_primary", "E-mail 2 Address": "email_secondary", "Mobile Phone": "phone_mobile", "Business Phone": "phone_other", "Company": "organization_name", "Job Title": "job_title", "Country/Region": "country", "City": "city"}', true),
('Google Contacts', 'google_contacts', '{"Given Name": "first_name", "Family Name": "last_name", "E-mail 1 - Value": "email_primary", "E-mail 2 - Value": "email_secondary", "Phone 1 - Value": "phone_mobile", "Organization 1 - Name": "organization_name", "Organization 1 - Title": "job_title", "Address 1 - Country": "country", "Address 1 - City": "city"}', true);