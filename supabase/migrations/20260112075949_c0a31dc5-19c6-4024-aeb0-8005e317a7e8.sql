-- Create bulletin board table for changeable messages
CREATE TABLE public.bulletin_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  background_color TEXT DEFAULT '#fef3c7',
  text_color TEXT DEFAULT '#92400e',
  icon TEXT DEFAULT 'megaphone',
  link_url TEXT,
  link_text TEXT,
  starts_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.bulletin_messages ENABLE ROW LEVEL SECURITY;

-- Public read access for active messages
CREATE POLICY "Anyone can view active bulletin messages" 
ON public.bulletin_messages 
FOR SELECT 
USING (is_active = true AND (expires_at IS NULL OR expires_at > now()));

-- Allow authenticated users to manage (for admin)
CREATE POLICY "Authenticated users can manage bulletin messages" 
ON public.bulletin_messages 
FOR ALL 
USING (true)
WITH CHECK (true);

-- Create trigger for updated_at
CREATE TRIGGER update_bulletin_messages_updated_at
BEFORE UPDATE ON public.bulletin_messages
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert a sample bulletin message
INSERT INTO public.bulletin_messages (title, content, icon, background_color, text_color)
VALUES (
  'ברוכים הבאים!',
  'אנחנו כאן לתמוך בכם ובמשפחותיכם. צרו קשר עוד היום.',
  'heart',
  '#fef3c7',
  '#92400e'
);