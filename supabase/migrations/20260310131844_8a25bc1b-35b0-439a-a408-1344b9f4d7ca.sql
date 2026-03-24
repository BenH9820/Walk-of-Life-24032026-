
CREATE TABLE public.potential_donors_no_email (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  job_title TEXT,
  organization TEXT,
  phone TEXT,
  country TEXT DEFAULT 'Israel',
  source_file TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.potential_donors_no_email ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view potential donors no email" ON public.potential_donors_no_email FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY "Staff can insert potential donors no email" ON public.potential_donors_no_email FOR INSERT WITH CHECK (is_staff(auth.uid()));
CREATE POLICY "Staff can update potential donors no email" ON public.potential_donors_no_email FOR UPDATE USING (is_staff(auth.uid()));
CREATE POLICY "Staff can delete potential donors no email" ON public.potential_donors_no_email FOR DELETE USING (is_staff(auth.uid()));
