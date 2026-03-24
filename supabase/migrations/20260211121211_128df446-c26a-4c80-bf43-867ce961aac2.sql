
-- Remove the permissive public INSERT policy
DROP POLICY IF EXISTS "Public can insert application forms" ON public.application_forms;

-- Create a controlled INSERT function instead
CREATE OR REPLACE FUNCTION public.create_application_form(
  _application_id uuid,
  _form_type text,
  _status text DEFAULT 'not_started'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  valid_types text[] := ARRAY['patient_consent', 'doctor_approval', 'power_of_attorney'];
  valid_statuses text[] := ARRAY['not_started', 'in_progress', 'completed'];
  _new_id uuid;
BEGIN
  -- Validate form type
  IF NOT (_form_type = ANY(valid_types)) THEN
    RAISE EXCEPTION 'Invalid form type: %', _form_type;
  END IF;

  -- Validate status
  IF NOT (_status = ANY(valid_statuses)) THEN
    RAISE EXCEPTION 'Invalid status: %', _status;
  END IF;

  -- Validate that the application exists
  IF NOT EXISTS (SELECT 1 FROM wish_applications WHERE id = _application_id) THEN
    RAISE EXCEPTION 'Application not found';
  END IF;

  -- Prevent duplicate form types per application
  IF EXISTS (SELECT 1 FROM application_forms WHERE application_id = _application_id AND form_type = _form_type) THEN
    RAISE EXCEPTION 'Form already exists for this application';
  END IF;

  INSERT INTO application_forms (application_id, form_type, status)
  VALUES (_application_id, _form_type, _status)
  RETURNING id INTO _new_id;

  RETURN _new_id;
END;
$$;
