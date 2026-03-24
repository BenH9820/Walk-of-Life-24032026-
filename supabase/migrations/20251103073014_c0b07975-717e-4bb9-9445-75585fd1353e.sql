-- Add fields for ambulance provider updates
ALTER TABLE public.ambulance_requests
ADD COLUMN IF NOT EXISTS ambulance_notes text,
ADD COLUMN IF NOT EXISTS ambulance_updated_at timestamp with time zone,
ADD COLUMN IF NOT EXISTS ambulance_updated_by text;

-- Add comment
COMMENT ON COLUMN public.ambulance_requests.ambulance_notes IS 'Notes/questions from ambulance provider (Yossi Ambulance)';
COMMENT ON COLUMN public.ambulance_requests.ambulance_updated_at IS 'When ambulance provider last updated the request';
COMMENT ON COLUMN public.ambulance_requests.ambulance_updated_by IS 'Name of person from ambulance provider who updated';

-- Create RLS policy for public access to update specific fields
CREATE POLICY "Public can update ambulance status and notes"
ON public.ambulance_requests
FOR UPDATE
USING (true)
WITH CHECK (true);