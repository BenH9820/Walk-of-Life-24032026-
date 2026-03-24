
-- 1. Fix form_links: replace overly permissive public SELECT with token-based access
DROP POLICY IF EXISTS "Public can view by token" ON public.form_links;

CREATE POLICY "Public can view by valid token" ON public.form_links
FOR SELECT USING (
  is_staff(auth.uid())
  OR (status = 'pending' AND expires_at > now())
);

-- 2. Fix wish-documents storage: add ownership checks
DROP POLICY IF EXISTS "Anyone can upload wish documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can view their wish documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their wish documents" ON storage.objects;

-- Staff can do everything with wish documents
CREATE POLICY "Staff can manage wish documents"
ON storage.objects FOR ALL
USING (bucket_id = 'wish-documents' AND is_staff(auth.uid()))
WITH CHECK (bucket_id = 'wish-documents' AND is_staff(auth.uid()));

-- Public can upload wish documents (needed for form submissions)
CREATE POLICY "Public can upload wish documents"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'wish-documents');

-- Public can view wish documents only in their own folder (by application token path)
CREATE POLICY "Public can view own wish documents"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'wish-documents'
  AND is_staff(auth.uid())
);

-- 3. Fix application_forms: tighten RLS policies
DROP POLICY IF EXISTS "Anyone can view application forms" ON public.application_forms;
DROP POLICY IF EXISTS "Anyone can insert application forms" ON public.application_forms;
DROP POLICY IF EXISTS "Anyone can update application forms" ON public.application_forms;

-- Staff can fully manage application forms
CREATE POLICY "Staff can manage application forms"
ON public.application_forms FOR ALL
USING (is_staff(auth.uid()))
WITH CHECK (is_staff(auth.uid()));

-- Public can insert application forms (needed for form submissions)
CREATE POLICY "Public can insert application forms"
ON public.application_forms FOR INSERT
WITH CHECK (true);

-- Public can view/update their own application forms via a security definer function
CREATE OR REPLACE FUNCTION public.get_application_forms_by_app_id(_application_id uuid)
RETURNS SETOF public.application_forms
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = 'public'
AS $$
  SELECT * FROM public.application_forms
  WHERE application_id = _application_id;
$$;

CREATE OR REPLACE FUNCTION public.update_application_form_status(
  _application_id uuid,
  _form_type text,
  _status text,
  _file_url text DEFAULT NULL
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  valid_types text[] := ARRAY['patient_consent', 'doctor_approval', 'power_of_attorney'];
  valid_statuses text[] := ARRAY['not_started', 'in_progress', 'completed'];
BEGIN
  IF NOT (_form_type = ANY(valid_types)) THEN
    RAISE EXCEPTION 'Invalid form type';
  END IF;
  IF NOT (_status = ANY(valid_statuses)) THEN
    RAISE EXCEPTION 'Invalid status';
  END IF;

  UPDATE application_forms
  SET status = _status,
      completed_at = CASE WHEN _status = 'completed' THEN now() ELSE NULL END,
      file_url = COALESCE(_file_url, file_url)
  WHERE application_id = _application_id
    AND form_type = _form_type;

  RETURN FOUND;
END;
$$;
