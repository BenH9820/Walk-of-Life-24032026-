-- Drop the old function with 3 arguments and recreate with 2
DROP FUNCTION IF EXISTS public.log_form_submission(TEXT, TEXT, TEXT);

-- Recreate with 2 arguments and SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.log_form_submission(
  _user_identifier TEXT,
  _form_type TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.form_submissions_log (user_identifier, form_type, submitted_at)
  VALUES (_user_identifier, _form_type, now());
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION public.log_form_submission(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_rate_limit(TEXT, TEXT, INTEGER, INTEGER) TO anon, authenticated;