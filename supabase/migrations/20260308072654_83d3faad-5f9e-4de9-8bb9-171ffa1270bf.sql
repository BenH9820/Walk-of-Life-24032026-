CREATE TABLE public.mail_merge_recipients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  merge_log_id uuid NOT NULL REFERENCES public.mail_merge_logs(id) ON DELETE CASCADE,
  recipient_name text,
  recipient_email text NOT NULL,
  recipient_source_id uuid,
  status text NOT NULL DEFAULT 'sent',
  error_message text,
  sent_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.mail_merge_recipients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view mail merge recipients" ON public.mail_merge_recipients
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Service role can insert mail merge recipients" ON public.mail_merge_recipients
  FOR INSERT WITH CHECK (true);

CREATE INDEX idx_mail_merge_recipients_log_id ON public.mail_merge_recipients(merge_log_id);