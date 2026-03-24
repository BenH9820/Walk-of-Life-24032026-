
-- Create staff notifications table
CREATE TABLE public.staff_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info' CHECK (type IN ('info', 'warning', 'urgent', 'success', 'task', 'wish', 'ambulance', 'feedback')),
  recipient_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  is_broadcast BOOLEAN NOT NULL DEFAULT false,
  is_read BOOLEAN NOT NULL DEFAULT false,
  read_at TIMESTAMPTZ,
  link_url TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_by_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ
);

-- Enable RLS
ALTER TABLE public.staff_notifications ENABLE ROW LEVEL SECURITY;

-- Staff can view notifications meant for them or broadcast
CREATE POLICY "Staff can view own or broadcast notifications"
ON public.staff_notifications FOR SELECT
TO authenticated
USING (
  public.is_staff(auth.uid()) AND (
    recipient_id = auth.uid() OR is_broadcast = true
  )
);

-- Staff can create notifications
CREATE POLICY "Staff can create notifications"
ON public.staff_notifications FOR INSERT
TO authenticated
WITH CHECK (public.is_staff(auth.uid()));

-- Staff can update their own notifications (mark as read)
CREATE POLICY "Staff can update own notifications"
ON public.staff_notifications FOR UPDATE
TO authenticated
USING (
  public.is_staff(auth.uid()) AND (
    recipient_id = auth.uid() OR is_broadcast = true
  )
);

-- Admin can delete any, staff can delete own
CREATE POLICY "Staff can delete own or admin any"
ON public.staff_notifications FOR DELETE
TO authenticated
USING (
  recipient_id = auth.uid() OR public.has_role(auth.uid(), 'admin')
);

-- Enable realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.staff_notifications;
