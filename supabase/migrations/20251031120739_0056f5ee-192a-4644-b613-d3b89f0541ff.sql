-- Create patient_support_agreements table
CREATE TABLE public.patient_support_agreements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_name TEXT NOT NULL,
  patient_id TEXT NOT NULL,
  patient_phone TEXT NOT NULL,
  patient_address TEXT,
  family_representative_name TEXT NOT NULL,
  family_representative_id TEXT NOT NULL,
  family_representative_phone TEXT NOT NULL,
  family_representative_relation TEXT NOT NULL,
  patient_signature TEXT NOT NULL,
  family_signature TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.patient_support_agreements ENABLE ROW LEVEL SECURITY;

-- Create policy for anyone to insert agreements
CREATE POLICY "Anyone can insert agreements" 
ON public.patient_support_agreements 
FOR INSERT 
WITH CHECK (true);

-- Create policy for staff to view all agreements
CREATE POLICY "Staff can view all agreements" 
ON public.patient_support_agreements 
FOR SELECT 
USING (is_staff(auth.uid()));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_patient_support_agreements_updated_at
BEFORE UPDATE ON public.patient_support_agreements
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();