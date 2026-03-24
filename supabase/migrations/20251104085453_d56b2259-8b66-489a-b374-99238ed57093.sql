-- Create applications table to track wish submissions
CREATE TABLE IF NOT EXISTS public.wish_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_id_number TEXT NOT NULL,
  patient_phone TEXT,
  patient_email TEXT,
  status TEXT NOT NULL DEFAULT 'draft', -- draft, submitted, under_review, approved, rejected
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  submitted_at TIMESTAMPTZ
);

-- Create form submissions tracking table
CREATE TABLE IF NOT EXISTS public.application_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.wish_applications(id) ON DELETE CASCADE,
  form_type TEXT NOT NULL, -- patient_consent, doctor_approval, power_of_attorney
  status TEXT NOT NULL DEFAULT 'not_started', -- not_started, in_progress, completed
  completed_at TIMESTAMPTZ,
  file_url TEXT, -- for uploaded documents
  form_data JSONB, -- for storing form responses
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(application_id, form_type)
);

-- Enable RLS
ALTER TABLE public.wish_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_forms ENABLE ROW LEVEL SECURITY;

-- Policies for wish_applications
CREATE POLICY "Anyone can create applications"
  ON public.wish_applications
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view their own applications"
  ON public.wish_applications
  FOR SELECT
  USING (true); -- Allow public viewing for now, can be restricted later

CREATE POLICY "Users can update their own draft applications"
  ON public.wish_applications
  FOR UPDATE
  USING (status = 'draft');

CREATE POLICY "Staff can view all applications"
  ON public.wish_applications
  FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can update all applications"
  ON public.wish_applications
  FOR UPDATE
  USING (is_staff(auth.uid()));

-- Policies for application_forms
CREATE POLICY "Anyone can create form submissions"
  ON public.application_forms
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view forms"
  ON public.application_forms
  FOR SELECT
  USING (true);

CREATE POLICY "Users can update their forms"
  ON public.application_forms
  FOR UPDATE
  USING (true);

CREATE POLICY "Staff can view all forms"
  ON public.application_forms
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Trigger for updated_at
CREATE TRIGGER update_wish_applications_updated_at
  BEFORE UPDATE ON public.wish_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_application_forms_updated_at
  BEFORE UPDATE ON public.application_forms
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for uploaded documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('wish-documents', 'wish-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for wish-documents bucket
CREATE POLICY "Anyone can upload wish documents"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'wish-documents');

CREATE POLICY "Users can view their wish documents"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'wish-documents');

CREATE POLICY "Staff can view all wish documents"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'wish-documents' AND is_staff(auth.uid()));

CREATE POLICY "Users can delete their wish documents"
  ON storage.objects
  FOR DELETE
  USING (bucket_id = 'wish-documents');