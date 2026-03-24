-- Create enum for event types
CREATE TYPE public.event_type AS ENUM (
  'last_wish',
  'welfare_activity',
  'visit',
  'emotional_therapy',
  'paramedical_therapy',
  'other'
);

-- Create enum for event status
CREATE TYPE public.event_status AS ENUM (
  'waiting_assignment',
  'assigned',
  'awaiting_family_approval',
  'approved',
  'completed',
  'cancelled'
);

-- Create enum for regions
CREATE TYPE public.region_type AS ENUM (
  'north',
  'center',
  'south',
  'jerusalem',
  'haifa',
  'sharon'
);

-- Create enum for volunteer specialties
CREATE TYPE public.specialty_type AS ENUM (
  'social_worker',
  'psychologist',
  'manicurist',
  'hairdresser',
  'musician',
  'driver',
  'doctor',
  'lawyer',
  'therapist',
  'other'
);

-- Create patients table
CREATE TABLE public.patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  id_number TEXT NOT NULL UNIQUE,
  age INTEGER,
  gender TEXT,
  medical_condition TEXT,
  region region_type NOT NULL,
  city TEXT NOT NULL,
  address TEXT,
  phone TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  preferred_language TEXT DEFAULT 'hebrew',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id)
);

-- Create volunteer_specialists table
CREATE TABLE public.volunteer_specialists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  specialty specialty_type NOT NULL,
  specialty_description TEXT,
  region region_type NOT NULL,
  available_days TEXT[] DEFAULT '{}',
  available_hours TEXT,
  has_vehicle BOOLEAN DEFAULT false,
  is_mobile BOOLEAN DEFAULT false,
  languages TEXT[] DEFAULT ARRAY['hebrew'],
  insurance_valid_until DATE,
  is_active BOOLEAN DEFAULT true,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create events table
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES public.patients(id) ON DELETE CASCADE,
  event_type event_type NOT NULL,
  event_description TEXT NOT NULL,
  status event_status NOT NULL DEFAULT 'waiting_assignment',
  region region_type NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  requested_date DATE NOT NULL,
  requested_time TIME NOT NULL,
  duration_hours NUMERIC,
  requires_medical_transport BOOLEAN DEFAULT false,
  transport_notes TEXT,
  assigned_coordinator UUID REFERENCES auth.users(id),
  family_feedback TEXT,
  volunteer_feedback TEXT,
  event_cost NUMERIC DEFAULT 0,
  attachments_urls TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id),
  completed_at TIMESTAMPTZ
);

-- Create event_volunteers junction table
CREATE TABLE public.event_volunteers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  volunteer_id UUID NOT NULL REFERENCES public.volunteer_specialists(id) ON DELETE CASCADE,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  assigned_by UUID REFERENCES auth.users(id),
  confirmed BOOLEAN DEFAULT false,
  feedback TEXT,
  UNIQUE(event_id, volunteer_id)
);

-- Create regional_coordinators table to map users to regions
CREATE TABLE public.regional_coordinators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  region region_type NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, region)
);

-- Add update triggers
CREATE TRIGGER update_patients_updated_at
  BEFORE UPDATE ON public.patients
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_volunteer_specialists_updated_at
  BEFORE UPDATE ON public.volunteer_specialists
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to check if user is regional coordinator for a region
CREATE OR REPLACE FUNCTION public.is_regional_coordinator(_user_id UUID, _region region_type)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.regional_coordinators
    WHERE user_id = _user_id AND region = _region
  ) OR public.has_role(_user_id, 'admin');
$$;

-- RLS Policies for patients
ALTER TABLE public.patients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all patients"
  ON public.patients FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Regional coordinators can view patients in their region"
  ON public.patients FOR SELECT
  USING (public.is_regional_coordinator(auth.uid(), region));

CREATE POLICY "Staff can insert patients"
  ON public.patients FOR INSERT
  WITH CHECK (public.is_staff(auth.uid()));

CREATE POLICY "Staff can update patients in their region"
  ON public.patients FOR UPDATE
  USING (
    public.has_role(auth.uid(), 'admin') OR 
    public.is_regional_coordinator(auth.uid(), region)
  );

CREATE POLICY "Admins can delete patients"
  ON public.patients FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for volunteer_specialists
ALTER TABLE public.volunteer_specialists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all volunteers"
  ON public.volunteer_specialists FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Regional coordinators can view volunteers in their region"
  ON public.volunteer_specialists FOR SELECT
  USING (public.is_regional_coordinator(auth.uid(), region));

CREATE POLICY "Staff can insert volunteers"
  ON public.volunteer_specialists FOR INSERT
  WITH CHECK (public.is_staff(auth.uid()));

CREATE POLICY "Staff can update volunteers in their region"
  ON public.volunteer_specialists FOR UPDATE
  USING (
    public.has_role(auth.uid(), 'admin') OR 
    public.is_regional_coordinator(auth.uid(), region)
  );

CREATE POLICY "Admins can delete volunteers"
  ON public.volunteer_specialists FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for events
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all events"
  ON public.events FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Regional coordinators can view events in their region"
  ON public.events FOR SELECT
  USING (public.is_regional_coordinator(auth.uid(), region));

CREATE POLICY "Staff can insert events"
  ON public.events FOR INSERT
  WITH CHECK (public.is_staff(auth.uid()));

CREATE POLICY "Staff can update events in their region"
  ON public.events FOR UPDATE
  USING (
    public.has_role(auth.uid(), 'admin') OR 
    public.is_regional_coordinator(auth.uid(), region)
  );

CREATE POLICY "Admins can delete events"
  ON public.events FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for event_volunteers
ALTER TABLE public.event_volunteers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can view event volunteers"
  ON public.event_volunteers FOR SELECT
  USING (public.is_staff(auth.uid()));

CREATE POLICY "Staff can assign volunteers to events"
  ON public.event_volunteers FOR INSERT
  WITH CHECK (public.is_staff(auth.uid()));

CREATE POLICY "Staff can update volunteer assignments"
  ON public.event_volunteers FOR UPDATE
  USING (public.is_staff(auth.uid()));

CREATE POLICY "Staff can remove volunteer assignments"
  ON public.event_volunteers FOR DELETE
  USING (public.is_staff(auth.uid()));

-- RLS Policies for regional_coordinators
ALTER TABLE public.regional_coordinators ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage regional coordinators"
  ON public.regional_coordinators FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Staff can view regional coordinators"
  ON public.regional_coordinators FOR SELECT
  USING (public.is_staff(auth.uid()));