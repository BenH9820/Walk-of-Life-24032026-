-- Create table for PWA installation settings
CREATE TABLE public.pwa_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text UNIQUE NOT NULL,
  setting_value text NOT NULL,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.pwa_settings ENABLE ROW LEVEL SECURITY;

-- Allow authenticated admins/staff to read and update
CREATE POLICY "Staff can read PWA settings"
ON public.pwa_settings
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Admins can update PWA settings"
ON public.pwa_settings
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert PWA settings"
ON public.pwa_settings
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Create function to verify install code (public access)
CREATE OR REPLACE FUNCTION public.verify_pwa_install_code(code text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.pwa_settings
    WHERE setting_key = 'install_code'
    AND setting_value = code
  )
$$;

-- Insert default install code
INSERT INTO public.pwa_settings (setting_key, setting_value, description)
VALUES ('install_code', '580767', 'קוד גישה להתקנת האפליקציה');