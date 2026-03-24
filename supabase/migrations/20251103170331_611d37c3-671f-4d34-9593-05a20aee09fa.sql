-- Add emergency contact email to patients table
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS emergency_contact_email text;

COMMENT ON COLUMN public.patients.emergency_contact_email IS 'Email of emergency contact/family member for feedback surveys';