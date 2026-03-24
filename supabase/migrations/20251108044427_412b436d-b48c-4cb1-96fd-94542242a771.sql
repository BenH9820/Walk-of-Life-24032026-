-- Create palliative_news table for news ticker
CREATE TABLE public.palliative_news (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.palliative_news ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Anyone can view active palliative news" 
ON public.palliative_news 
FOR SELECT 
USING (is_active = true);

-- Create policy for authenticated users to manage news
CREATE POLICY "Authenticated users can manage palliative news" 
ON public.palliative_news 
FOR ALL 
USING (auth.role() = 'authenticated');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_palliative_news_updated_at
BEFORE UPDATE ON public.palliative_news
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial news items
INSERT INTO public.palliative_news (title, url, display_order, is_active) VALUES
('מחקר חדש: שיפור באיכות החיים בזכות טיפול פליאטיבי מוקדם', 'https://www.health.gov.il/palliative-care', 1, true),
('כנס בינלאומי לרפואה פליאטיבית יתקיים בישראל', 'https://www.palliative.org.il/', 2, true),
('משרד הבריאות מרחיב את שירותי הטיפול הפליאטיבי', 'https://www.health.gov.il/', 3, true);