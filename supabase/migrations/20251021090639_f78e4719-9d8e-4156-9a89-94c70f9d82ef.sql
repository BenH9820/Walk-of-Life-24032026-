-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create storage bucket for moments media
INSERT INTO storage.buckets (id, name, public)
VALUES ('moments-media', 'moments-media', true);

-- Create RLS policies for moments-media bucket
CREATE POLICY "Public can view moments media"
ON storage.objects FOR SELECT
USING (bucket_id = 'moments-media');

CREATE POLICY "Authenticated users can upload moments media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'moments-media' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update moments media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'moments-media' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete moments media"
ON storage.objects FOR DELETE
USING (bucket_id = 'moments-media' AND auth.role() = 'authenticated');

-- Create moments_stories table
CREATE TABLE public.moments_stories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  media_url TEXT,
  media_type TEXT CHECK (media_type IN ('image', 'video')),
  date TEXT NOT NULL,
  icon_color TEXT NOT NULL DEFAULT 'red',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on moments_stories
ALTER TABLE public.moments_stories ENABLE ROW LEVEL SECURITY;

-- RLS policies for moments_stories
CREATE POLICY "Anyone can view stories"
ON public.moments_stories FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can insert stories"
ON public.moments_stories FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update stories"
ON public.moments_stories FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete stories"
ON public.moments_stories FOR DELETE
USING (auth.role() = 'authenticated');

-- Create trigger for updated_at
CREATE TRIGGER update_moments_stories_updated_at
BEFORE UPDATE ON public.moments_stories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.moments_stories (title, description, date, icon_color, display_order)
VALUES 
  ('משאלת חתונה', 'שרה, מטופלת בת 45, חלמה לראות את בתה מתחתנת. בזכות העמותה, ארגנו חתונה מרגשת בחצר ביתה, עם כל המשפחה והחברים. "זה היה הרגע הכי מאושר בחיי", אמרה שרה.', 'יוני 2024', 'red', 1),
  ('מפגש עם נכד', 'דוד, מטופל בן 72, ביקש לפגוש את נכדו שגר בחו"ל. העמותה סייעה בארגון הטיסה והמפגש המרגש. "ראיתי את הדור הבא שלי, וזה נתן לי שלווה", שיתף דוד.', 'מאי 2024', 'yellow', 2),
  ('יום בים', 'מרים, מטופלת בת 58, חלמה לראות את הים פעם אחרונה. העמותה ארגנה טיול מותאם עם צוות רפואי, והיא נהנתה מיום מלא אהבה ושמחה על חוף הים.', 'אפריל 2024', 'purple', 3);