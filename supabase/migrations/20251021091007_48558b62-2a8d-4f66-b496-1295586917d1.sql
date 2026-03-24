-- Create storage bucket for memory journey media
INSERT INTO storage.buckets (id, name, public)
VALUES ('memory-media', 'memory-media', true);

-- Create RLS policies for memory-media bucket
CREATE POLICY "Public can view memory media"
ON storage.objects FOR SELECT
USING (bucket_id = 'memory-media');

CREATE POLICY "Authenticated users can upload memory media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'memory-media' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update memory media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'memory-media' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete memory media"
ON storage.objects FOR DELETE
USING (bucket_id = 'memory-media' AND auth.role() = 'authenticated');

-- Create memory_stories table
CREATE TABLE public.memory_stories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  media_url TEXT,
  media_type TEXT CHECK (media_type IN ('image', 'video')),
  category TEXT NOT NULL CHECK (category IN ('life-story', 'memory-album', 'future-letters', 'memory-garden')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on memory_stories
ALTER TABLE public.memory_stories ENABLE ROW LEVEL SECURITY;

-- RLS policies for memory_stories
CREATE POLICY "Anyone can view memory stories"
ON public.memory_stories FOR SELECT
USING (true);

CREATE POLICY "Authenticated users can insert memory stories"
ON public.memory_stories FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update memory stories"
ON public.memory_stories FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete memory stories"
ON public.memory_stories FOR DELETE
USING (auth.role() = 'authenticated');

-- Create trigger for updated_at
CREATE TRIGGER update_memory_stories_updated_at
BEFORE UPDATE ON public.memory_stories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();