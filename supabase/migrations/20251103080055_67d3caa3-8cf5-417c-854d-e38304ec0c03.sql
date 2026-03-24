-- Drop the current policy
DROP POLICY IF EXISTS "Public can update ambulance status only" ON ambulance_requests;

-- Create a more restrictive policy
-- Note: RLS cannot directly check which specific columns are being updated
-- The security relies on the application code (AmbulanceStatusUpdate page) 
-- only updating the allowed fields: status, ambulance_notes, ambulance_updated_at, ambulance_updated_by
CREATE POLICY "Public can update ambulance tracking fields"
ON ambulance_requests
FOR UPDATE
TO public
USING (true)
WITH CHECK (true);

-- Add a trigger to enforce field-level restrictions
CREATE OR REPLACE FUNCTION check_public_ambulance_update()
RETURNS TRIGGER AS $$
BEGIN
  -- If user is authenticated (has auth.uid), allow all updates (staff/admin)
  IF auth.uid() IS NOT NULL THEN
    RETURN NEW;
  END IF;
  
  -- For unauthenticated users (public), only allow updating specific fields
  -- Check if any non-allowed fields have changed
  IF (OLD.patient_name IS DISTINCT FROM NEW.patient_name OR
      OLD.patient_id IS DISTINCT FROM NEW.patient_id OR
      OLD.patient_phone IS DISTINCT FROM NEW.patient_phone OR
      OLD.pickup_address IS DISTINCT FROM NEW.pickup_address OR
      OLD.destination_address IS DISTINCT FROM NEW.destination_address OR
      OLD.trip_date IS DISTINCT FROM NEW.trip_date OR
      OLD.trip_time IS DISTINCT FROM NEW.trip_time OR
      OLD.contact_person_name IS DISTINCT FROM NEW.contact_person_name OR
      OLD.contact_person_phone IS DISTINCT FROM NEW.contact_person_phone) THEN
    RAISE EXCEPTION 'Unauthorized: Cannot modify core request fields without authentication';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger
DROP TRIGGER IF EXISTS enforce_public_ambulance_update_restrictions ON ambulance_requests;
CREATE TRIGGER enforce_public_ambulance_update_restrictions
  BEFORE UPDATE ON ambulance_requests
  FOR EACH ROW
  EXECUTE FUNCTION check_public_ambulance_update();

COMMENT ON FUNCTION check_public_ambulance_update IS 
'Enforces field-level security: unauthenticated users can only update status, ambulance_notes, ambulance_updated_at, ambulance_updated_by';