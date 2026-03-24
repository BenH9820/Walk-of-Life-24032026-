-- Create table for synced Salesforce contacts
CREATE TABLE IF NOT EXISTS public.salesforce_contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  salesforce_id text UNIQUE NOT NULL,
  email text NOT NULL,
  first_name text,
  last_name text,
  phone text,
  account_name text,
  title text,
  department text,
  mailing_street text,
  mailing_city text,
  mailing_state text,
  mailing_postal_code text,
  mailing_country text,
  lead_source text,
  last_synced_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.salesforce_contacts ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Staff can view all Salesforce contacts"
  ON public.salesforce_contacts
  FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert Salesforce contacts"
  ON public.salesforce_contacts
  FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update Salesforce contacts"
  ON public.salesforce_contacts
  FOR UPDATE
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete Salesforce contacts"
  ON public.salesforce_contacts
  FOR DELETE
  USING (is_staff(auth.uid()));

-- Create index for faster lookups
CREATE INDEX idx_salesforce_contacts_email ON public.salesforce_contacts(email);
CREATE INDEX idx_salesforce_contacts_salesforce_id ON public.salesforce_contacts(salesforce_id);
CREATE INDEX idx_salesforce_contacts_last_synced ON public.salesforce_contacts(last_synced_at);

-- Create trigger for updated_at
CREATE TRIGGER update_salesforce_contacts_updated_at
  BEFORE UPDATE ON public.salesforce_contacts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();