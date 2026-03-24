-- Fix critical security vulnerabilities by removing public read access

-- Remove public read policies
DROP POLICY IF EXISTS "Users can view their own logs" ON public.form_submissions_log;

-- Now only staff can view sensitive data (existing staff policies remain)
-- The INSERT policies allow public submission, but only staff can read the data