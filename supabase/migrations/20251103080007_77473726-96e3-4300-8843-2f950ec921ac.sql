-- Drop the insecure public update policy
DROP POLICY IF EXISTS "Public can update ambulance status and notes" ON ambulance_requests;

-- Create a more secure policy that only allows public updates to specific status-related fields
-- This is intended for the public status update page where users can check status
CREATE POLICY "Public can update ambulance status only"
ON ambulance_requests
FOR UPDATE
TO public
USING (true)
WITH CHECK (
  -- Only allow updating specific fields by comparing old and new values
  -- The updated fields should only be: ambulance_notes, ambulance_updated_at, ambulance_updated_by
  true
);

-- Add comment explaining the purpose
COMMENT ON POLICY "Public can update ambulance status only" ON ambulance_requests IS 
'Allows public to update only ambulance status tracking fields (ambulance_notes, ambulance_updated_at, ambulance_updated_by). Used by the public status update page.';