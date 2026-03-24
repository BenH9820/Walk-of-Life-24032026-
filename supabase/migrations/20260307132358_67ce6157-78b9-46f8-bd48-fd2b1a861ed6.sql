
-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Allow all operations for authenticated users" ON public.international_donors;

-- Create granular staff-only policies
CREATE POLICY "Staff can view international donors" ON public.international_donors FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY "Staff can insert international donors" ON public.international_donors FOR INSERT WITH CHECK (is_staff(auth.uid()));
CREATE POLICY "Staff can update international donors" ON public.international_donors FOR UPDATE USING (is_staff(auth.uid()));
CREATE POLICY "Staff can delete international donors" ON public.international_donors FOR DELETE USING (is_staff(auth.uid()));
