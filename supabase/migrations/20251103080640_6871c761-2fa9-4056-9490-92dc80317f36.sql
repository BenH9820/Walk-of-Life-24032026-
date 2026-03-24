-- Create in-kind donations table
CREATE TABLE public.in_kind_donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  
  -- Donor details
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  company_name TEXT,
  role TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  address TEXT,
  service_areas TEXT[] NOT NULL,
  languages TEXT[] NOT NULL,
  
  -- Donation types (multiple selection stored as array)
  donation_types TEXT[] NOT NULL,
  
  -- Donation details
  donation_description TEXT NOT NULL,
  unit_type TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  frequency TEXT NOT NULL,
  date_range_start DATE,
  date_range_end DATE,
  service_location TEXT,
  geographic_coverage TEXT[] NOT NULL,
  limitations TEXT,
  estimated_value NUMERIC,
  
  -- Availability
  preferred_days TEXT[] NOT NULL,
  preferred_hours TEXT,
  short_notice BOOLEAN DEFAULT false,
  coordination_method TEXT NOT NULL,
  
  -- Recognition
  allow_public_recognition BOOLEAN DEFAULT false,
  recognition_preference TEXT,
  newsletter_consent BOOLEAN DEFAULT false,
  
  -- Signature
  signature_data TEXT NOT NULL,
  signature_date DATE NOT NULL,
  
  -- Status
  status TEXT DEFAULT 'pending' NOT NULL,
  admin_notes TEXT
);

-- Enable RLS
ALTER TABLE public.in_kind_donations ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can insert donations"
ON public.in_kind_donations
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Staff can view all donations"
ON public.in_kind_donations
FOR SELECT
TO public
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can update donations"
ON public.in_kind_donations
FOR UPDATE
TO public
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete donations"
ON public.in_kind_donations
FOR DELETE
TO public
USING (is_staff(auth.uid()));

-- Trigger for updated_at
CREATE TRIGGER update_in_kind_donations_updated_at
BEFORE UPDATE ON public.in_kind_donations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Audit trigger
CREATE TRIGGER audit_in_kind_donations
AFTER INSERT OR UPDATE OR DELETE ON public.in_kind_donations
FOR EACH ROW
EXECUTE FUNCTION public.log_audit();

COMMENT ON TABLE public.in_kind_donations IS 
'Stores in-kind donation offers from suppliers, businesses, and professionals';