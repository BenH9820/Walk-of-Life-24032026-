-- Enable admin users to upload PWA icons to wish-documents bucket
-- Allow staff/admin users to upload PWA icons
CREATE POLICY "Allow admins to upload PWA icons"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'wish-documents' 
  AND (storage.foldername(name))[1] = 'pwa-icons'
  AND public.is_staff(auth.uid())
);

-- Allow staff/admin users to update PWA icons
CREATE POLICY "Allow admins to update PWA icons"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'wish-documents' 
  AND (storage.foldername(name))[1] = 'pwa-icons'
  AND public.is_staff(auth.uid())
)
WITH CHECK (
  bucket_id = 'wish-documents' 
  AND (storage.foldername(name))[1] = 'pwa-icons'
  AND public.is_staff(auth.uid())
);

-- Allow staff/admin users to delete PWA icons
CREATE POLICY "Allow admins to delete PWA icons"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'wish-documents' 
  AND (storage.foldername(name))[1] = 'pwa-icons'
  AND public.is_staff(auth.uid())
);

-- Allow public read access to PWA icons (needed for PWA installation)
CREATE POLICY "Allow public read access to PWA icons"
ON storage.objects
FOR SELECT
TO public
USING (
  bucket_id = 'wish-documents' 
  AND (storage.foldername(name))[1] = 'pwa-icons'
);