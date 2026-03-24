-- Add case_description field to ambulance_requests table
ALTER TABLE public.ambulance_requests 
ADD COLUMN case_description text;