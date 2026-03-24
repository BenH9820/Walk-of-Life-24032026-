-- Fix Critical Security Issue: ambulance_requests public UPDATE policy
-- This migration replaces the dangerous public UPDATE policy with secure, restricted policies

-- 1. Drop the dangerous public update policy that allows anyone to modify anything
DROP POLICY IF EXISTS "Public can update ambulance tracking fields" ON public.ambulance_requests;

-- 2. Create staff-only update policy for full control
CREATE POLICY "Staff can update all ambulance request fields"
ON public.ambulance_requests
FOR UPDATE
TO authenticated
USING (is_staff(auth.uid()))
WITH CHECK (is_staff(auth.uid()));

-- 3. Create a SECURITY DEFINER function for controlled public updates
-- This allows ambulance drivers/coordinators to update ONLY specific tracking fields
-- without authentication, but with strict field validation
CREATE OR REPLACE FUNCTION public.update_ambulance_tracking(
  _request_id uuid,
  _driver_name text DEFAULT NULL,
  _driver_phone text DEFAULT NULL,
  _ambulance_notes text DEFAULT NULL,
  _ambulance_updated_by text DEFAULT NULL,
  _status text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _affected_rows int;
BEGIN
  -- Validate that the request exists
  IF NOT EXISTS (SELECT 1 FROM ambulance_requests WHERE id = _request_id) THEN
    RAISE EXCEPTION 'Ambulance request not found';
  END IF;

  -- Validate status if provided (only allow specific tracking statuses)
  IF _status IS NOT NULL AND _status NOT IN ('in_transit', 'arrived', 'completed', 'delayed') THEN
    RAISE EXCEPTION 'Invalid status. Allowed values: in_transit, arrived, completed, delayed';
  END IF;

  -- Update only the allowed tracking fields
  UPDATE ambulance_requests
  SET 
    driver_name = COALESCE(_driver_name, driver_name),
    driver_phone = COALESCE(_driver_phone, driver_phone),
    ambulance_notes = COALESCE(_ambulance_notes, ambulance_notes),
    ambulance_updated_by = COALESCE(_ambulance_updated_by, ambulance_updated_by),
    ambulance_updated_at = now(),
    status = COALESCE(_status, status),
    updated_at = now()
  WHERE id = _request_id;

  GET DIAGNOSTICS _affected_rows = ROW_COUNT;
  
  RETURN _affected_rows > 0;
END;
$$;

-- 4. Grant execute permission on the function to public (for ambulance driver apps)
GRANT EXECUTE ON FUNCTION public.update_ambulance_tracking TO public;

-- 5. Add comment explaining the security model
COMMENT ON FUNCTION public.update_ambulance_tracking IS 
  'Allows controlled public updates of ambulance tracking fields only. '
  'This function restricts updates to: driver_name, driver_phone, ambulance_notes, '
  'ambulance_updated_by, and status (with validation). '
  'All other fields require staff authentication via RLS policies.';