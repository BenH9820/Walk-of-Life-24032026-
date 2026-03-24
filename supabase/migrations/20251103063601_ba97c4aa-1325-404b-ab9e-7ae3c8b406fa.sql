-- Create ambulance requests table
CREATE TABLE IF NOT EXISTS public.ambulance_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Request details
  request_date DATE NOT NULL,
  
  -- Responsible person at organization
  responsible_name TEXT NOT NULL DEFAULT 'ויקטוריה',
  responsible_phone TEXT NOT NULL DEFAULT '051-558-5368',
  
  -- Driver details (from Yossi Ambulance)
  driver_name TEXT,
  driver_phone TEXT,
  approval_date DATE,
  
  -- Organization contact
  org_contact_name TEXT NOT NULL DEFAULT 'בן הראל',
  org_contact_phone TEXT NOT NULL DEFAULT '054-433-8712',
  
  -- Trip details
  trip_date DATE NOT NULL,
  trip_time TIME NOT NULL,
  return_time TIME,
  
  -- Patient details
  patient_name TEXT NOT NULL,
  patient_id TEXT NOT NULL,
  patient_phone TEXT,
  
  -- Pickup location
  pickup_address TEXT NOT NULL,
  pickup_has_elevator BOOLEAN DEFAULT false,
  
  -- Medical needs
  needs_wheelchair BOOLEAN DEFAULT false,
  needs_oxygen BOOLEAN DEFAULT false,
  needs_waiting BOOLEAN DEFAULT false,
  family_name_for_waiting TEXT,
  
  -- Destination
  destination_address TEXT NOT NULL,
  round_trip BOOLEAN DEFAULT true,
  
  -- Contact person details
  contact_person_name TEXT NOT NULL,
  contact_person_relation TEXT NOT NULL,
  contact_person_phone TEXT NOT NULL,
  contact_person_id TEXT NOT NULL,
  
  -- Escort details
  escort_name TEXT,
  escort_relation TEXT,
  escort_phone TEXT,
  escort_pickup_same_location BOOLEAN DEFAULT true,
  escort_pickup_address TEXT,
  
  -- Service type
  service_type TEXT CHECK (service_type IN ('palliative', 'other')) DEFAULT 'palliative',
  coordinator_type TEXT, -- nurse/social worker
  coordinator_name TEXT,
  
  -- Additional needs
  additional_notes TEXT,
  
  -- Status tracking
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'cancelled')),
  whatsapp_sent_at TIMESTAMP WITH TIME ZONE,
  
  -- Staff member who created the request
  created_by UUID REFERENCES auth.users(id),
  
  -- Waiver form
  waiver_form_url TEXT
);

-- Enable RLS
ALTER TABLE public.ambulance_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Staff can view all ambulance requests"
  ON public.ambulance_requests
  FOR SELECT
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can insert ambulance requests"
  ON public.ambulance_requests
  FOR INSERT
  WITH CHECK (is_staff(auth.uid()));

CREATE POLICY "Staff can update ambulance requests"
  ON public.ambulance_requests
  FOR UPDATE
  USING (is_staff(auth.uid()));

CREATE POLICY "Staff can delete ambulance requests"
  ON public.ambulance_requests
  FOR DELETE
  USING (is_staff(auth.uid()));

-- Create trigger for updated_at
CREATE TRIGGER update_ambulance_requests_updated_at
  BEFORE UPDATE ON public.ambulance_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create index for better query performance
CREATE INDEX idx_ambulance_requests_status ON public.ambulance_requests(status);
CREATE INDEX idx_ambulance_requests_trip_date ON public.ambulance_requests(trip_date);
CREATE INDEX idx_ambulance_requests_created_by ON public.ambulance_requests(created_by);