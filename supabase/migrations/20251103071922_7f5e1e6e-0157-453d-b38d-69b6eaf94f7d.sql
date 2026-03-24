-- Add escort additional fields to ambulance_requests table
ALTER TABLE public.ambulance_requests 
ADD COLUMN escort_id text,
ADD COLUMN escort_phone_secondary text,
ADD COLUMN escort_email text,
ADD COLUMN escort_notes text;