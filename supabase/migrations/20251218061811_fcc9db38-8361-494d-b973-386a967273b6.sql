-- Create a dedicated table for institutional feedback
CREATE TABLE public.institutional_feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  institution_type TEXT NOT NULL,
  institution_name TEXT,
  respondent_name TEXT,
  respondent_contact TEXT,
  clarity_rating INTEGER CHECK (clarity_rating >= 1 AND clarity_rating <= 5),
  responsiveness_rating INTEGER CHECK (responsiveness_rating >= 1 AND responsiveness_rating <= 5),
  conduct_rating INTEGER CHECK (conduct_rating >= 1 AND conduct_rating <= 5),
  continuity_rating INTEGER CHECK (continuity_rating >= 1 AND continuity_rating <= 5),
  patient_contribution TEXT,
  volunteer_integration TEXT,
  institutional_value TEXT,
  improvement TEXT,
  additional_notes TEXT,
  consent_type TEXT DEFAULT 'internal',
  language TEXT DEFAULT 'he',
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.institutional_feedback ENABLE ROW LEVEL SECURITY;

-- Allow public to insert feedback (anonymous submissions)
CREATE POLICY "Anyone can submit institutional feedback"
ON public.institutional_feedback
FOR INSERT
WITH CHECK (true);

-- Only staff can view feedback
CREATE POLICY "Staff can view institutional feedback"
ON public.institutional_feedback
FOR SELECT
USING (public.is_staff(auth.uid()));

-- Staff can update feedback
CREATE POLICY "Staff can update institutional feedback"
ON public.institutional_feedback
FOR UPDATE
USING (public.is_staff(auth.uid()));

-- Add trigger for updated_at
CREATE TRIGGER update_institutional_feedback_updated_at
BEFORE UPDATE ON public.institutional_feedback
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();