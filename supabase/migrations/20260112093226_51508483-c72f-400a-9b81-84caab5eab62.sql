-- Add English translation columns to bulletin_messages
ALTER TABLE public.bulletin_messages 
ADD COLUMN IF NOT EXISTS title_en TEXT,
ADD COLUMN IF NOT EXISTS content_en TEXT,
ADD COLUMN IF NOT EXISTS link_text_en TEXT;