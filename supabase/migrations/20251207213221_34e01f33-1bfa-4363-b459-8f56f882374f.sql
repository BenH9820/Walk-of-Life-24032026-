-- Add extended fields to wish_applications table for staff submissions
ALTER TABLE public.wish_applications
ADD COLUMN IF NOT EXISTS submitter_type text DEFAULT 'public',
ADD COLUMN IF NOT EXISTS submitter_id uuid REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS submitter_name text,
ADD COLUMN IF NOT EXISTS submitter_role text,
ADD COLUMN IF NOT EXISTS patient_age integer,
ADD COLUMN IF NOT EXISTS patient_gender text,
ADD COLUMN IF NOT EXISTS patient_address text,
ADD COLUMN IF NOT EXISTS patient_city text,
ADD COLUMN IF NOT EXISTS medical_condition text,
ADD COLUMN IF NOT EXISTS prognosis text,
ADD COLUMN IF NOT EXISTS treating_physician text,
ADD COLUMN IF NOT EXISTS treating_institution text,
ADD COLUMN IF NOT EXISTS emergency_contact_name text,
ADD COLUMN IF NOT EXISTS emergency_contact_phone text,
ADD COLUMN IF NOT EXISTS emergency_contact_relation text,
ADD COLUMN IF NOT EXISTS wish_description text,
ADD COLUMN IF NOT EXISTS wish_type text,
ADD COLUMN IF NOT EXISTS wish_priority text DEFAULT 'normal',
ADD COLUMN IF NOT EXISTS special_requirements text,
ADD COLUMN IF NOT EXISTS mobility_status text,
ADD COLUMN IF NOT EXISTS medical_equipment_needed text[],
ADD COLUMN IF NOT EXISTS preferred_dates text,
ADD COLUMN IF NOT EXISTS staff_notes text;

-- Update RLS policy for staff to insert wishes
CREATE POLICY "Staff can insert wish applications" 
ON public.wish_applications 
FOR INSERT 
TO authenticated
WITH CHECK (is_staff(auth.uid()));

-- Update RLS policy for staff to update all wishes
DROP POLICY IF EXISTS "Staff can update all applications" ON public.wish_applications;
CREATE POLICY "Staff can update all applications" 
ON public.wish_applications 
FOR UPDATE 
TO authenticated
USING (is_staff(auth.uid()))
WITH CHECK (is_staff(auth.uid()));

-- Staff can delete wishes
CREATE POLICY "Staff can delete wish applications" 
ON public.wish_applications 
FOR DELETE 
TO authenticated
USING (is_staff(auth.uid()));