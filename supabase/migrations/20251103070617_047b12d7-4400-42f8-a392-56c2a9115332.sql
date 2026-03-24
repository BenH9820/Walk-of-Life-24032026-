-- Add medical equipment and medications fields to ambulance_requests table
ALTER TABLE public.ambulance_requests 
ADD COLUMN medical_equipment_adjustable_bed boolean DEFAULT false,
ADD COLUMN medical_equipment_oxygen_system boolean DEFAULT false,
ADD COLUMN medical_equipment_monitor boolean DEFAULT false,
ADD COLUMN medical_equipment_iv_kit boolean DEFAULT false,
ADD COLUMN medical_equipment_catheter_kit boolean DEFAULT false,
ADD COLUMN medical_equipment_suction boolean DEFAULT false,
ADD COLUMN medical_equipment_support_pillows boolean DEFAULT false,
ADD COLUMN required_medications_morphine boolean DEFAULT false,
ADD COLUMN required_medications_midazolam boolean DEFAULT false,
ADD COLUMN required_medications_ondansetron boolean DEFAULT false,
ADD COLUMN required_medications_atropine boolean DEFAULT false,
ADD COLUMN required_medications_dexamethasone boolean DEFAULT false,
ADD COLUMN medical_team_notes text,
ADD COLUMN known_medical_risks text,
ADD COLUMN palliative_medical_file boolean DEFAULT false;