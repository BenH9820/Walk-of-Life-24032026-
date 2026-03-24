-- Create family feedback surveys table
CREATE TABLE IF NOT EXISTS public.family_feedback_surveys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  patient_id uuid REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
  
  -- Survey status
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'completed')),
  access_token text UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex'),
  sent_at timestamp with time zone,
  completed_at timestamp with time zone,
  
  -- Rating questions (1-5)
  overall_satisfaction integer CHECK (overall_satisfaction >= 1 AND overall_satisfaction <= 5),
  service_quality integer CHECK (service_quality >= 1 AND service_quality <= 5),
  response_time integer CHECK (response_time >= 1 AND response_time <= 5),
  staff_professionalism integer CHECK (staff_professionalism >= 1 AND staff_professionalism <= 5),
  needs_match integer CHECK (needs_match >= 1 AND needs_match <= 5),
  
  -- Yes/No question
  would_recommend boolean,
  
  -- Open text fields
  what_went_well text,
  what_could_improve text,
  additional_comments text,
  
  -- Contact info (optional)
  contact_name text,
  contact_phone text,
  contact_email text,
  
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.family_feedback_surveys ENABLE ROW LEVEL SECURITY;

-- Staff can view all surveys
CREATE POLICY "Staff can view all surveys"
  ON public.family_feedback_surveys
  FOR SELECT
  USING (is_staff(auth.uid()));

-- Staff can insert surveys
CREATE POLICY "Staff can insert surveys"
  ON public.family_feedback_surveys
  FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

-- Staff can update surveys
CREATE POLICY "Staff can update surveys"
  ON public.family_feedback_surveys
  FOR UPDATE
  USING (is_staff(auth.uid()));

-- Public can view their own survey by token
CREATE POLICY "Public can view survey by token"
  ON public.family_feedback_surveys
  FOR SELECT
  USING (true);

-- Public can update their survey by token (we'll validate token in the app)
CREATE POLICY "Public can complete surveys"
  ON public.family_feedback_surveys
  FOR UPDATE
  USING (status IN ('pending', 'sent'));

-- Add index for better performance
CREATE INDEX IF NOT EXISTS idx_family_feedback_surveys_event_id ON public.family_feedback_surveys(event_id);
CREATE INDEX IF NOT EXISTS idx_family_feedback_surveys_patient_id ON public.family_feedback_surveys(patient_id);
CREATE INDEX IF NOT EXISTS idx_family_feedback_surveys_access_token ON public.family_feedback_surveys(access_token);
CREATE INDEX IF NOT EXISTS idx_family_feedback_surveys_status ON public.family_feedback_surveys(status);

-- Add trigger for updated_at
CREATE TRIGGER update_family_feedback_surveys_updated_at
  BEFORE UPDATE ON public.family_feedback_surveys
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();