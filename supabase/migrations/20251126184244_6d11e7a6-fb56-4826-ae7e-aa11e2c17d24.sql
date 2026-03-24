-- Create recaptcha_logs table to track all verification attempts
CREATE TABLE public.recaptcha_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  form_type TEXT NOT NULL,
  recaptcha_score NUMERIC(3,2),
  success BOOLEAN NOT NULL,
  action TEXT,
  user_identifier TEXT,
  ip_address TEXT,
  user_agent TEXT,
  error_message TEXT
);

-- Enable RLS
ALTER TABLE public.recaptcha_logs ENABLE ROW LEVEL SECURITY;

-- Staff can view all logs
CREATE POLICY "Staff can view all recaptcha logs"
  ON public.recaptcha_logs
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Service role can insert logs
CREATE POLICY "Service role can insert recaptcha logs"
  ON public.recaptcha_logs
  FOR INSERT
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX idx_recaptcha_logs_created_at ON public.recaptcha_logs(created_at DESC);
CREATE INDEX idx_recaptcha_logs_form_type ON public.recaptcha_logs(form_type);
CREATE INDEX idx_recaptcha_logs_score ON public.recaptcha_logs(recaptcha_score);