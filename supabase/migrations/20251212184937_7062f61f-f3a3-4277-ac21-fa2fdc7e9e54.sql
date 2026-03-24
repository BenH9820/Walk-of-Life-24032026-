-- Create donation notifications settings table
CREATE TABLE public.donation_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donation_id TEXT NOT NULL UNIQUE,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'ILS',
  donor_name TEXT,
  donor_email TEXT,
  campaign_name TEXT,
  message TEXT,
  source TEXT DEFAULT 'jgive',
  external_id TEXT,
  notified_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create notification settings table
CREATE TABLE public.donation_notification_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT NOT NULL UNIQUE,
  setting_value TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.donation_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donation_notification_settings ENABLE ROW LEVEL SECURITY;

-- RLS policies - staff only for viewing donations
CREATE POLICY "Staff can view donation notifications"
ON public.donation_notifications
FOR SELECT
USING (public.is_staff(auth.uid()));

-- Allow webhook inserts (will use secret token validation in edge function)
CREATE POLICY "Allow webhook inserts"
ON public.donation_notifications
FOR INSERT
WITH CHECK (true);

-- Staff only for settings
CREATE POLICY "Staff can manage notification settings"
ON public.donation_notification_settings
FOR ALL
USING (public.is_staff(auth.uid()));

-- Insert default settings
INSERT INTO public.donation_notification_settings (setting_key, setting_value, is_active)
VALUES 
  ('email_recipients', 'office@wol.org.il', true),
  ('whatsapp_number', '972515585368', true),
  ('notifications_enabled', 'true', true),
  ('webhook_secret', gen_random_uuid()::text, true);

-- Create trigger for updated_at
CREATE TRIGGER update_donation_notification_settings_updated_at
BEFORE UPDATE ON public.donation_notification_settings
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();