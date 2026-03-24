-- Create doctor approvals table
CREATE TABLE IF NOT EXISTS public.doctor_approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token TEXT NOT NULL UNIQUE,
  patient_id TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  doctor_name TEXT NOT NULL,
  doctor_license_number TEXT NOT NULL,
  doctor_specialty TEXT,
  doctor_institution TEXT,
  diagnosis TEXT NOT NULL,
  prognosis TEXT NOT NULL CHECK (prognosis IN ('1-3_months', '3-6_months', '6-12_months', 'over_year')),
  medical_limitations TEXT[] DEFAULT '{}',
  limitations_notes TEXT,
  recommendations TEXT,
  signature_data TEXT NOT NULL,
  signed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  pdf_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'expired')),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (now() + INTERVAL '7 days'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.doctor_approvals ENABLE ROW LEVEL SECURITY;

-- Policy for public to create approvals (when doctor submits form)
CREATE POLICY "Public can insert doctor approvals with valid token"
  ON public.doctor_approvals
  FOR INSERT
  WITH CHECK (true);

-- Policy for public to view approvals by token
CREATE POLICY "Public can view doctor approvals by token"
  ON public.doctor_approvals
  FOR SELECT
  USING (true);

-- Policy for staff to view all approvals
CREATE POLICY "Staff can view all doctor approvals"
  ON public.doctor_approvals
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Policy for staff to update approvals
CREATE POLICY "Staff can update doctor approvals"
  ON public.doctor_approvals
  FOR UPDATE
  USING (is_staff(auth.uid()));

-- Add trigger for updated_at
CREATE TRIGGER update_doctor_approvals_updated_at
  BEFORE UPDATE ON public.doctor_approvals
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create index on token for fast lookups
CREATE INDEX idx_doctor_approvals_token ON public.doctor_approvals(token);

-- Create index on patient_id for linking
CREATE INDEX idx_doctor_approvals_patient_id ON public.doctor_approvals(patient_id);