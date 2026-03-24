
-- Create foundation_videos table
CREATE TABLE public.foundation_videos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  video_type TEXT NOT NULL DEFAULT 'upload', -- 'upload' or 'youtube'
  video_url TEXT, -- storage URL or YouTube URL
  youtube_url TEXT,
  thumbnail_url TEXT,
  duration_seconds INTEGER,
  tags TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE public.foundation_videos ENABLE ROW LEVEL SECURITY;

-- Staff can do everything
CREATE POLICY "Staff can view all videos" ON public.foundation_videos FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY "Staff can insert videos" ON public.foundation_videos FOR INSERT WITH CHECK (is_staff(auth.uid()));
CREATE POLICY "Staff can update videos" ON public.foundation_videos FOR UPDATE USING (is_staff(auth.uid()));
CREATE POLICY "Staff can delete videos" ON public.foundation_videos FOR DELETE USING (is_staff(auth.uid()));

-- Create storage bucket for video files
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('foundation-videos', 'foundation-videos', true, 524288000, ARRAY['video/mp4', 'video/webm', 'video/quicktime', 'video/avi', 'image/jpeg', 'image/png', 'image/webp']);

-- Storage policies
CREATE POLICY "Staff can upload videos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'foundation-videos' AND is_staff(auth.uid()));
CREATE POLICY "Staff can update videos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'foundation-videos' AND is_staff(auth.uid()));
CREATE POLICY "Staff can delete videos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'foundation-videos' AND is_staff(auth.uid()));
CREATE POLICY "Anyone can view foundation videos" ON storage.objects FOR SELECT USING (bucket_id = 'foundation-videos');
