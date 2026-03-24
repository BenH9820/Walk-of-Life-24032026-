-- Add access_token to patient_support_agreements for public access
ALTER TABLE public.patient_support_agreements 
ADD COLUMN IF NOT EXISTS access_token text DEFAULT encode(extensions.gen_random_bytes(32), 'hex'::text),
ADD COLUMN IF NOT EXISTS status text DEFAULT 'pending',
ADD COLUMN IF NOT EXISTS staff_notes text;

-- Add access_token to wish_applications if not exists
ALTER TABLE public.wish_applications 
ADD COLUMN IF NOT EXISTS access_token text DEFAULT encode(extensions.gen_random_bytes(32), 'hex'::text);

-- Create unique indexes for tokens
CREATE UNIQUE INDEX IF NOT EXISTS patient_support_agreements_access_token_idx ON public.patient_support_agreements(access_token);
CREATE UNIQUE INDEX IF NOT EXISTS wish_applications_access_token_idx ON public.wish_applications(access_token);

-- Create form_links table for tracking generated links
CREATE TABLE IF NOT EXISTS public.form_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_type text NOT NULL,
  patient_name text NOT NULL,
  patient_id text,
  access_token text NOT NULL DEFAULT encode(extensions.gen_random_bytes(32), 'hex'::text),
  target_audience text NOT NULL,
  expires_at timestamp with time zone DEFAULT (now() + interval '30 days'),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  created_by uuid,
  used_at timestamp with time zone,
  status text NOT NULL DEFAULT 'pending'
);

-- Enable RLS
ALTER TABLE public.form_links ENABLE ROW LEVEL SECURITY;

-- RLS policies for form_links
CREATE POLICY "Staff can manage form links" ON public.form_links
FOR ALL USING (is_staff(auth.uid()));

CREATE POLICY "Public can view by token" ON public.form_links
FOR SELECT USING (true);

CREATE POLICY "Public can update by token" ON public.form_links
FOR UPDATE USING (status = 'pending');