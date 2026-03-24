-- Add patient_phone_secondary field to ambulance_requests table
ALTER TABLE public.ambulance_requests 
ADD COLUMN patient_phone_secondary text;