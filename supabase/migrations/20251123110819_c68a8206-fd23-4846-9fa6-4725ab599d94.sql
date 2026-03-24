-- Drop the existing check constraint
ALTER TABLE public.memory_stories DROP CONSTRAINT IF EXISTS memory_stories_category_check;

-- Add new check constraint with life-inspiration category
ALTER TABLE public.memory_stories 
ADD CONSTRAINT memory_stories_category_check 
CHECK (category IN ('life-story', 'memory-album', 'future-letters', 'memory-garden', 'life-inspiration'));