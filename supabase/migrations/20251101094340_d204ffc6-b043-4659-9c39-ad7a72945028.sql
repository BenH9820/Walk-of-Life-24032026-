-- Add new column for para-medical specialist or special medical requests
ALTER TABLE patient_support_agreements
ADD COLUMN IF NOT EXISTS para_medical_request text;

COMMENT ON COLUMN patient_support_agreements.para_medical_request IS 'Optional field for requesting para-medical specialist or special medical care arrangements';