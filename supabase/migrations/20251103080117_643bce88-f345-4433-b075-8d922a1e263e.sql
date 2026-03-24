-- Fix the search_path issue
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
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;