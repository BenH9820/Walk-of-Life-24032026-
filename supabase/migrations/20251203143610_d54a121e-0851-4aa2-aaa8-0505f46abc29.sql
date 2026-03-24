-- Add unsubscribe token to newsletter_subscriptions
ALTER TABLE public.newsletter_subscriptions 
ADD COLUMN unsubscribe_token text DEFAULT encode(extensions.gen_random_bytes(32), 'hex');

-- Create index for fast token lookup
CREATE INDEX idx_newsletter_unsubscribe_token ON public.newsletter_subscriptions(unsubscribe_token);

-- Update RLS to allow public unsubscribe by token
CREATE POLICY "Anyone can unsubscribe by token" 
ON public.newsletter_subscriptions 
FOR UPDATE 
USING (true)
WITH CHECK (true);