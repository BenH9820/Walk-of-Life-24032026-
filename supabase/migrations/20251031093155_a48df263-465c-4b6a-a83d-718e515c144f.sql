-- Create table for confidentiality forms
CREATE TABLE public.confidentiality_forms (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  id_number TEXT NOT NULL,
  address TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  signature_data TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.confidentiality_forms ENABLE ROW LEVEL SECURITY;

-- Staff can view all forms
CREATE POLICY "Staff can view all forms"
ON public.confidentiality_forms
FOR SELECT
USING (is_staff(auth.uid()));

-- Anyone can insert forms (for volunteers)
CREATE POLICY "Anyone can insert forms"
ON public.confidentiality_forms
FOR INSERT
WITH CHECK (true);

-- Add trigger for automatic timestamp updates
CREATE TRIGGER update_confidentiality_forms_updated_at
BEFORE UPDATE ON public.confidentiality_forms
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();