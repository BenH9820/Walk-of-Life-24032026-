
-- Create staff tasks table
CREATE TABLE public.staff_tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  assigned_to_name TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_by_name TEXT,
  due_date DATE,
  related_patient_id TEXT,
  related_patient_name TEXT,
  related_event_id UUID,
  category TEXT DEFAULT 'general' CHECK (category IN ('general', 'wish', 'ambulance', 'event', 'feedback', 'volunteer', 'admin')),
  notes TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.staff_tasks ENABLE ROW LEVEL SECURITY;

-- Staff can view all tasks
CREATE POLICY "Staff can view all tasks"
ON public.staff_tasks FOR SELECT
TO authenticated
USING (public.is_staff(auth.uid()));

-- Staff can create tasks
CREATE POLICY "Staff can create tasks"
ON public.staff_tasks FOR INSERT
TO authenticated
WITH CHECK (public.is_staff(auth.uid()));

-- Staff can update tasks
CREATE POLICY "Staff can update tasks"
ON public.staff_tasks FOR UPDATE
TO authenticated
USING (public.is_staff(auth.uid()));

-- Staff can delete tasks they created or admins can delete any
CREATE POLICY "Staff can delete own tasks or admin any"
ON public.staff_tasks FOR DELETE
TO authenticated
USING (
  created_by = auth.uid() OR public.has_role(auth.uid(), 'admin')
);

-- Trigger for updated_at
CREATE TRIGGER update_staff_tasks_updated_at
BEFORE UPDATE ON public.staff_tasks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
