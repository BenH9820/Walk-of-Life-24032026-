-- Add French and Russian translation columns to bulletin_messages
ALTER TABLE public.bulletin_messages
ADD COLUMN title_fr TEXT,
ADD COLUMN content_fr TEXT,
ADD COLUMN link_text_fr TEXT,
ADD COLUMN title_ru TEXT,
ADD COLUMN content_ru TEXT,
ADD COLUMN link_text_ru TEXT;