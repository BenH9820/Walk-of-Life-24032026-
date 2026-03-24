-- Create volunteer_registrations table
CREATE TABLE public.volunteer_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  id_number TEXT NOT NULL,
  birth_date DATE NOT NULL,
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  region TEXT NOT NULL,
  volunteer_types TEXT[] NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.volunteer_registrations ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can insert volunteer registrations"
ON public.volunteer_registrations
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Staff can view all volunteer registrations"
ON public.volunteer_registrations
FOR SELECT
TO authenticated
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can update volunteer registrations"
ON public.volunteer_registrations
FOR UPDATE
TO authenticated
USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete volunteer registrations"
ON public.volunteer_registrations
FOR DELETE
TO authenticated
USING (is_staff(auth.uid()));

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_volunteer_registrations_updated_at
BEFORE UPDATE ON public.volunteer_registrations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create audit trigger
CREATE TRIGGER audit_volunteer_registrations
AFTER INSERT OR UPDATE OR DELETE ON public.volunteer_registrations
FOR EACH ROW
EXECUTE FUNCTION public.log_audit();