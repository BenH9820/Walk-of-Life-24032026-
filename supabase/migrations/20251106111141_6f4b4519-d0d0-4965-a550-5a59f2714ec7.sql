-- Create storage bucket for memorial product customizations
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'memorial-customizations',
  'memorial-customizations',
  false,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
);

-- Allow authenticated users to upload their customization files
CREATE POLICY "Users can upload their own customization files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'memorial-customizations' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to view their own customization files
CREATE POLICY "Users can view their own customization files"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'memorial-customizations' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow staff to view all customization files
CREATE POLICY "Staff can view all customization files"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'memorial-customizations' AND
  is_staff(auth.uid())
);

-- Allow users to delete their own customization files
CREATE POLICY "Users can delete their own customization files"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'memorial-customizations' AND
  auth.uid()::text = (storage.foldername(name))[1]
);