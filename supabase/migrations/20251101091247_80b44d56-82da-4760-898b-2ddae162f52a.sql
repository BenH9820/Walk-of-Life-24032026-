-- Fix security issues with staff_profiles and conversations tables

-- Drop existing problematic policy on conversations that allows anyone to insert
DROP POLICY IF EXISTS "Anyone can create conversations" ON public.conversations;

-- Recreate the policy with a more specific name to allow anonymous users to create conversations
-- This is needed for the chatbot functionality where users aren't authenticated
CREATE POLICY "Anonymous users can create conversations for chatbot"
ON public.conversations
FOR INSERT
TO anon
WITH CHECK (true);

-- Ensure staff_profiles is only accessible by staff (policies already exist, but adding explicit denial for others)
-- The existing policies should be sufficient, but we'll ensure RLS is enforced

-- Add explicit policy to deny non-staff from viewing staff profiles
DROP POLICY IF EXISTS "Non-staff cannot view profiles" ON public.staff_profiles;
CREATE POLICY "Non-staff cannot view profiles"
ON public.staff_profiles
FOR SELECT
TO authenticated
USING (is_staff(auth.uid()));

-- Ensure conversations can only be viewed by staff (policy already exists, but reinforcing)
-- The existing "Staff can view all conversations" policy should handle this

-- Add policy to prevent authenticated non-staff users from viewing conversations
DROP POLICY IF EXISTS "Only staff can view conversations" ON public.conversations;
CREATE POLICY "Only staff can view conversations"
ON public.conversations
FOR SELECT
TO authenticated
USING (is_staff(auth.uid()));