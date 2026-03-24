-- Fix volunteer_registrations: Restrict public INSERT to require authentication
DROP POLICY IF EXISTS "Allow public inserts" ON public.volunteer_registrations;
DROP POLICY IF EXISTS "Anyone can submit volunteer registration" ON public.volunteer_registrations;

-- Create a more secure policy for volunteer registration submissions
-- Allow authenticated users to insert their own registrations
CREATE POLICY "Authenticated users can submit volunteer registration"
ON public.volunteer_registrations
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Allow anonymous submissions only through edge function (which validates reCAPTCHA)
-- The edge function uses service role key, so we need a policy that allows edge function inserts
CREATE POLICY "Service role can insert volunteer registrations"
ON public.volunteer_registrations
FOR INSERT
TO service_role
WITH CHECK (true);

-- Fix doctor_approvals: Require valid token for INSERT
DROP POLICY IF EXISTS "Anyone can insert doctor approval" ON public.doctor_approvals;
DROP POLICY IF EXISTS "Allow public inserts" ON public.doctor_approvals;

-- Create policy that validates token exists and is valid
CREATE POLICY "Token-validated inserts for doctor approvals"
ON public.doctor_approvals
FOR INSERT
WITH CHECK (
  -- Only allow inserts where the token is provided and exists in form_links
  EXISTS (
    SELECT 1 FROM public.form_links
    WHERE access_token = token
    AND form_type = 'doctor_approval'
    AND status = 'pending'
    AND (expires_at IS NULL OR expires_at > now())
  )
);