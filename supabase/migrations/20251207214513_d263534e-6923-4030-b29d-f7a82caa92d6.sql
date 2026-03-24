-- Fix palliative_news RLS policy - drop existing policies first and recreate

-- Drop all existing policies to ensure clean state
DROP POLICY IF EXISTS "Authenticated users can manage palliative news" ON public.palliative_news;
DROP POLICY IF EXISTS "Anyone can view active palliative news" ON public.palliative_news;
DROP POLICY IF EXISTS "Staff can view all palliative news" ON public.palliative_news;
DROP POLICY IF EXISTS "Staff can insert palliative news" ON public.palliative_news;
DROP POLICY IF EXISTS "Staff can update palliative news" ON public.palliative_news;
DROP POLICY IF EXISTS "Staff can delete palliative news" ON public.palliative_news;

-- Create proper staff-only policies
CREATE POLICY "Anyone can view active palliative news" 
ON public.palliative_news 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Staff can view all palliative news" 
ON public.palliative_news 
FOR SELECT 
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert palliative news" 
ON public.palliative_news 
FOR INSERT 
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update palliative news" 
ON public.palliative_news 
FOR UPDATE 
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete palliative news" 
ON public.palliative_news 
FOR DELETE 
USING (is_staff(auth.uid()));