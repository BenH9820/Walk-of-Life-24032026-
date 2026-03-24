-- Create newsletters table
CREATE TABLE IF NOT EXISTS public.newsletters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  file_url TEXT NOT NULL,
  issue_number INTEGER NOT NULL,
  publish_date TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.newsletters ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view newsletters
CREATE POLICY "Anyone can view newsletters"
ON public.newsletters
FOR SELECT
USING (true);

-- Allow authenticated users to manage newsletters
CREATE POLICY "Authenticated users can insert newsletters"
ON public.newsletters
FOR INSERT
TO authenticated
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update newsletters"
ON public.newsletters
FOR UPDATE
TO authenticated
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete newsletters"
ON public.newsletters
FOR DELETE
TO authenticated
USING (auth.role() = 'authenticated');

-- Add trigger for updated_at
CREATE TRIGGER update_newsletters_updated_at
  BEFORE UPDATE ON public.newsletters
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();