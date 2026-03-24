-- Fix doctor_approvals: Restrict public SELECT to only view by matching token
DROP POLICY IF EXISTS "Public can view doctor approvals by token" ON public.doctor_approvals;

CREATE POLICY "Public can view doctor approvals by token" 
ON public.doctor_approvals 
FOR SELECT 
USING (
  -- Only allow access if a token is provided in the request and matches
  -- This prevents public from seeing ALL records
  auth.uid() IS NOT NULL OR 
  (current_setting('request.headers', true)::json->>'x-access-token') = token
);

-- Alternative simpler approach: Only staff can view, public uses edge function
DROP POLICY IF EXISTS "Public can view doctor approvals by token" ON public.doctor_approvals;

CREATE POLICY "Only staff can view doctor approvals" 
ON public.doctor_approvals 
FOR SELECT 
USING (is_staff(auth.uid()));