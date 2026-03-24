-- Create table for transparency documents
CREATE TABLE public.transparency_documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  file_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.transparency_documents ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view documents"
ON public.transparency_documents
FOR SELECT
USING (true);

CREATE POLICY "Staff can insert documents"
ON public.transparency_documents
FOR INSERT
WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update documents"
ON public.transparency_documents
FOR UPDATE
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete documents"
ON public.transparency_documents
FOR DELETE
USING (is_staff(auth.uid()));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_transparency_documents_updated_at
BEFORE UPDATE ON public.transparency_documents
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('transparency-documents', 'transparency-documents', true);

-- Create storage policies
CREATE POLICY "Anyone can view documents"
ON storage.objects
FOR SELECT
USING (bucket_id = 'transparency-documents');

CREATE POLICY "Staff can upload documents"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'transparency-documents' AND is_staff(auth.uid()));

CREATE POLICY "Staff can update documents"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'transparency-documents' AND is_staff(auth.uid()));

CREATE POLICY "Staff can delete documents"
ON storage.objects
FOR DELETE
USING (bucket_id = 'transparency-documents' AND is_staff(auth.uid()));