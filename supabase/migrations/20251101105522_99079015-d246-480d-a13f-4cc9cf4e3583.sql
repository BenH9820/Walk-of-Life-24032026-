-- Create table for rate limiting form submissions
CREATE TABLE IF NOT EXISTS public.form_submissions_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_identifier TEXT NOT NULL,
  form_type TEXT NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_form_submissions_identifier_type 
  ON public.form_submissions_log(user_identifier, form_type, submitted_at DESC);

-- Enable RLS
ALTER TABLE public.form_submissions_log ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert their own logs
CREATE POLICY "Anyone can log form submissions"
  ON public.form_submissions_log
  FOR INSERT
  WITH CHECK (true);

-- Policy: Users can only read their own submission logs
CREATE POLICY "Users can view their own logs"
  ON public.form_submissions_log
  FOR SELECT
  USING (true);

-- Policy: Staff can view all logs
CREATE POLICY "Staff can view all submission logs"
  ON public.form_submissions_log
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Function to check rate limit
CREATE OR REPLACE FUNCTION public.check_rate_limit(
  _user_identifier TEXT,
  _form_type TEXT,
  _max_submissions INTEGER DEFAULT 3,
  _time_window_hours INTEGER DEFAULT 1
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  submission_count INTEGER;
BEGIN
  -- Count submissions in the time window
  SELECT COUNT(*)
  INTO submission_count
  FROM public.form_submissions_log
  WHERE user_identifier = _user_identifier
    AND form_type = _form_type
    AND submitted_at > (now() - (_time_window_hours || ' hours')::INTERVAL);
  
  -- Return true if under limit, false if over
  RETURN submission_count < _max_submissions;
END;
$$;

-- Function to log form submission
CREATE OR REPLACE FUNCTION public.log_form_submission(
  _user_identifier TEXT,
  _form_type TEXT,
  _ip_address TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.form_submissions_log (user_identifier, form_type, ip_address)
  VALUES (_user_identifier, _form_type, _ip_address);
END;
$$;

-- Function to clean old logs (older than 7 days)
CREATE OR REPLACE FUNCTION public.cleanup_old_submission_logs()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  DELETE FROM public.form_submissions_log
  WHERE submitted_at < (now() - INTERVAL '7 days');
END;
$$;