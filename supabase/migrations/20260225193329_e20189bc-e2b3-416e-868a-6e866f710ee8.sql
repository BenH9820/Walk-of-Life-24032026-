
-- Function to map volunteer types to specialty_type enum
CREATE OR REPLACE FUNCTION public.map_volunteer_type_to_specialty(vol_type text)
RETURNS specialty_type
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $$
BEGIN
  RETURN CASE 
    WHEN vol_type IN ('music', 'מוזיקה') THEN 'musician'::specialty_type
    WHEN vol_type IN ('drivers', 'נהגים', 'הסעות') THEN 'driver'::specialty_type
    WHEN vol_type IN ('beautyTherapists', 'hairStylists', 'מניקור', 'ספרות') THEN 'hairdresser'::specialty_type
    WHEN vol_type IN ('socialWork', 'עבודה סוציאלית') THEN 'social_worker'::specialty_type
    WHEN vol_type IN ('palliativePhysicians', 'רופאים') THEN 'doctor'::specialty_type
    WHEN vol_type IN ('patientRights', 'זכויות חולים', 'mediators', 'תיווך') THEN 'lawyer'::specialty_type
    WHEN vol_type IN ('spiritualGuidance', 'הדרכה רוחנית') THEN 'therapist'::specialty_type
    WHEN vol_type IN ('wishGranting', 'הגשמת משאלות', 'patientCompanions', 'ליווי מטופלים', 'ליווי חולים', 'תמיכה במשפחות') THEN 'other'::specialty_type
    ELSE 'other'::specialty_type
  END;
END;
$$;

-- Function to map Hebrew region names to region_type enum
CREATE OR REPLACE FUNCTION public.map_region_name_to_enum(region_name text)
RETURNS region_type
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $$
BEGIN
  RETURN CASE 
    WHEN region_name ILIKE '%צפון%' THEN 'north'::region_type
    WHEN region_name ILIKE '%מרכז%' THEN 'center'::region_type
    WHEN region_name ILIKE '%דרום%' THEN 'south'::region_type
    WHEN region_name ILIKE '%ירושלים%' THEN 'jerusalem'::region_type
    WHEN region_name ILIKE '%חיפה%' THEN 'haifa'::region_type
    WHEN region_name ILIKE '%שרון%' THEN 'sharon'::region_type
    ELSE 'center'::region_type
  END;
END;
$$;

-- Trigger function: auto-insert new volunteer registrations into volunteer_specialists
CREATE OR REPLACE FUNCTION public.auto_add_volunteer_specialist()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _specialty specialty_type;
  _region region_type;
  _vol_type text;
BEGIN
  _region := map_region_name_to_enum(NEW.region);
  
  -- Use the first volunteer type for specialty
  _vol_type := NEW.volunteer_types[1];
  _specialty := map_volunteer_type_to_specialty(_vol_type);
  
  -- Insert into volunteer_specialists (skip if email already exists)
  INSERT INTO volunteer_specialists (full_name, email, phone, specialty, specialty_description, region, is_active)
  VALUES (
    NEW.first_name || ' ' || NEW.last_name,
    NEW.email,
    NEW.phone,
    _specialty,
    array_to_string(NEW.volunteer_types, ', '),
    _region,
    true
  )
  ON CONFLICT DO NOTHING;
  
  RETURN NEW;
END;
$$;

-- Create the trigger
CREATE TRIGGER trg_auto_add_volunteer_specialist
AFTER INSERT ON volunteer_registrations
FOR EACH ROW
EXECUTE FUNCTION auto_add_volunteer_specialist();

-- Import existing 16 registrations (deduplicated by email, taking latest)
INSERT INTO volunteer_specialists (full_name, email, phone, specialty, specialty_description, region, is_active)
SELECT DISTINCT ON (vr.email)
  vr.first_name || ' ' || vr.last_name,
  vr.email,
  vr.phone,
  map_volunteer_type_to_specialty(vr.volunteer_types[1]),
  array_to_string(vr.volunteer_types, ', '),
  map_region_name_to_enum(vr.region),
  true
FROM volunteer_registrations vr
WHERE vr.email NOT IN (SELECT email FROM volunteer_specialists WHERE email IS NOT NULL)
ORDER BY vr.email, vr.created_at DESC;
