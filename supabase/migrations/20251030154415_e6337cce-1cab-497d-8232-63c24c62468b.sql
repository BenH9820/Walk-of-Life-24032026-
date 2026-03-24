-- Create testimonials table for thank you letters
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  content TEXT NOT NULL,
  date TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view testimonials
CREATE POLICY "Anyone can view testimonials"
ON public.testimonials
FOR SELECT
USING (true);

-- Allow authenticated users to insert testimonials
CREATE POLICY "Authenticated users can insert testimonials"
ON public.testimonials
FOR INSERT
TO authenticated
WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated users to update testimonials
CREATE POLICY "Authenticated users can update testimonials"
ON public.testimonials
FOR UPDATE
TO authenticated
USING (auth.role() = 'authenticated');

-- Allow authenticated users to delete testimonials
CREATE POLICY "Authenticated users can delete testimonials"
ON public.testimonials
FOR DELETE
TO authenticated
USING (auth.role() = 'authenticated');

-- Add trigger for updated_at
CREATE TRIGGER update_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();