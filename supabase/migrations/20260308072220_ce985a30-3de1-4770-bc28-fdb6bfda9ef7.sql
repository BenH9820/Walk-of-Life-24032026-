CREATE TABLE public.mail_merge_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  subject text NOT NULL,
  from_name text NOT NULL,
  from_email text NOT NULL,
  recipient_source text NOT NULL,
  recipient_count integer NOT NULL DEFAULT 0,
  sent_count integer NOT NULL DEFAULT 0,
  failed_count integer NOT NULL DEFAULT 0,
  is_rtl boolean NOT NULL DEFAULT false,
  include_logo boolean NOT NULL DEFAULT false,
  test_mode boolean NOT NULL DEFAULT false,
  errors text[] DEFAULT '{}'::text[],
  sent_by uuid REFERENCES auth.users(id) ON DELETE SET NULL
);

ALTER TABLE public.mail_merge_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view mail merge logs" ON public.mail_merge_logs
  FOR SELECT USING (is_staff(auth.uid()));

CREATE POLICY "Service role can insert mail merge logs" ON public.mail_merge_logs
  FOR INSERT WITH CHECK (true);