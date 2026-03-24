-- Create donors table
CREATE TABLE public.donors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  
  -- Personal Information
  full_name text NOT NULL,
  date_of_birth date,
  gender text,
  email text NOT NULL,
  mobile_phone text,
  
  -- Address
  street_address text,
  city text,
  postal_code text,
  country text DEFAULT 'Israel',
  
  -- Organization
  organization_name text,
  job_title text,
  
  -- Donation Information
  donation_type text NOT NULL, -- monetary, in-kind, recurring, memorial, anonymous
  donation_amount numeric,
  donation_currency text DEFAULT 'ILS',
  donation_date date NOT NULL DEFAULT CURRENT_DATE,
  donation_channel text, -- IsraelGives, PayBox, Bit, bank transfer, etc.
  
  -- Communication Preferences
  preferred_language text DEFAULT 'he', -- he, en, ru, ar, am
  preferred_contact text DEFAULT 'email', -- email, whatsapp, phone
  consent_updates boolean DEFAULT false,
  
  -- Additional Info
  notes text,
  source_of_connection text,
  campaign_name text,
  
  -- Tracking
  lifetime_donations numeric DEFAULT 0,
  donation_count integer DEFAULT 1,
  last_contact_date timestamp with time zone,
  birthday_greeting_sent_year integer,
  thank_you_sent boolean DEFAULT false,
  certificate_generated boolean DEFAULT false
);

-- Create donation history table
CREATE TABLE public.donation_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid REFERENCES public.donors(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  
  donation_amount numeric NOT NULL,
  donation_currency text DEFAULT 'ILS',
  donation_type text NOT NULL,
  donation_channel text,
  campaign_name text,
  notes text,
  
  thank_you_sent boolean DEFAULT false,
  thank_you_sent_at timestamp with time zone,
  certificate_url text
);

-- Create automated messages log
CREATE TABLE public.donor_messages_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid REFERENCES public.donors(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  
  message_type text NOT NULL, -- thank_you, birthday, anniversary, update
  sent_via text, -- email, whatsapp, sms
  subject text,
  status text DEFAULT 'sent', -- sent, failed, pending
  error_message text
);

-- Enable RLS
ALTER TABLE public.donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donor_messages_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for donors
CREATE POLICY "Staff can view all donors"
  ON public.donors FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert donors"
  ON public.donors FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update donors"
  ON public.donors FOR UPDATE
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete donors"
  ON public.donors FOR DELETE
  USING (is_staff(auth.uid()));

-- RLS Policies for donation_history
CREATE POLICY "Staff can view all donation history"
  ON public.donation_history FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert donation history"
  ON public.donation_history FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update donation history"
  ON public.donation_history FOR UPDATE
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete donation history"
  ON public.donation_history FOR DELETE
  USING (is_staff(auth.uid()));

-- RLS Policies for donor_messages_log
CREATE POLICY "Staff can view all messages log"
  ON public.donor_messages_log FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert messages log"
  ON public.donor_messages_log FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

-- Create indexes for better performance
CREATE INDEX idx_donors_email ON public.donors(email);
CREATE INDEX idx_donors_donation_date ON public.donors(donation_date);
CREATE INDEX idx_donors_date_of_birth ON public.donors(date_of_birth);
CREATE INDEX idx_donation_history_donor_id ON public.donation_history(donor_id);
CREATE INDEX idx_donor_messages_donor_id ON public.donor_messages_log(donor_id);

-- Create trigger for updated_at
CREATE TRIGGER update_donors_updated_at
  BEFORE UPDATE ON public.donors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create audit triggers
CREATE TRIGGER audit_donors_changes
  AFTER INSERT OR UPDATE OR DELETE ON public.donors
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_donation_history_changes
  AFTER INSERT OR UPDATE OR DELETE ON public.donation_history
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();