-- Add ambulance_waiting_required column to ambulance_requests table
ALTER TABLE public.ambulance_requests 
ADD COLUMN ambulance_waiting_required boolean DEFAULT false;