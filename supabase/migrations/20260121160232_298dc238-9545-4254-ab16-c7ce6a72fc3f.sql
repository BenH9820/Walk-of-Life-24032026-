-- Add image_url column to bulletin_messages table
ALTER TABLE public.bulletin_messages 
ADD COLUMN image_url TEXT;