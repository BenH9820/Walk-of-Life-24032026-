-- Add email column to patients table if it doesn't exist
ALTER TABLE public.patients 
ADD COLUMN IF NOT EXISTS email text;