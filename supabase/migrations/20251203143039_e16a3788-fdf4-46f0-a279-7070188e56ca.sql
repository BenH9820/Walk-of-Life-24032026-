-- Add first_name and last_name columns to newsletter_subscriptions for mail merge
ALTER TABLE public.newsletter_subscriptions 
ADD COLUMN first_name text,
ADD COLUMN last_name text;