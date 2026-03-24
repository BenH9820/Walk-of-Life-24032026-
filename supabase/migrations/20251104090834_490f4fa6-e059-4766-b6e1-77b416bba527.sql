-- Create power of attorney forms table
CREATE TABLE IF NOT EXISTS public.power_of_attorney_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_id TEXT NOT NULL,
  attorney_name TEXT NOT NULL,
  attorney_id TEXT NOT NULL,
  relation TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  authorizations TEXT[] NOT NULL DEFAULT '{}',
  valid_from DATE NOT NULL DEFAULT CURRENT_DATE,
  valid_until DATE,
  legal_disclaimer_ack BOOLEAN NOT NULL DEFAULT false,
  initials_patient TEXT,
  patient_signature TEXT NOT NULL,
  attorney_signature TEXT NOT NULL,
  signed_pdf_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.power_of_attorney_forms ENABLE ROW LEVEL SECURITY;

-- Policy for staff to view all forms
CREATE POLICY "Staff can view all power of attorney forms"
  ON public.power_of_attorney_forms
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Policy for anyone to insert forms
CREATE POLICY "Anyone can insert power of attorney forms"
  ON public.power_of_attorney_forms
  FOR INSERT
  WITH CHECK (true);

-- Add trigger for updated_at
CREATE TRIGGER update_power_of_attorney_forms_updated_at
  BEFORE UPDATE ON public.power_of_attorney_forms
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();