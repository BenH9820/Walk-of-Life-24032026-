-- Create zapier_settings table
CREATE TABLE IF NOT EXISTS public.zapier_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  setting_key TEXT UNIQUE NOT NULL,
  webhook_url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.zapier_settings ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated admin users
CREATE POLICY "Admin users can manage Zapier settings"
  ON public.zapier_settings
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Create trigger for updated_at
CREATE TRIGGER update_zapier_settings_updated_at
  BEFORE UPDATE ON public.zapier_settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default donation webhook setting
INSERT INTO public.zapier_settings (setting_key, webhook_url, is_active, description)
VALUES ('donation_webhook', '', false, 'Webhook URL for new donation notifications')
ON CONFLICT (setting_key) DO NOTHING;