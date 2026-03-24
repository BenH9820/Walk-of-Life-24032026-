-- Create table for partner organizations
CREATE TABLE public.partner_organizations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  website_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.partner_organizations ENABLE ROW LEVEL SECURITY;

-- Create policy for public viewing
CREATE POLICY "Anyone can view partner organizations" 
ON public.partner_organizations 
FOR SELECT 
USING (true);

-- Create policy for authenticated users to manage
CREATE POLICY "Authenticated users can insert partner organizations" 
ON public.partner_organizations 
FOR INSERT 
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update partner organizations" 
ON public.partner_organizations 
FOR UPDATE 
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete partner organizations" 
ON public.partner_organizations 
FOR DELETE 
USING (auth.role() = 'authenticated');