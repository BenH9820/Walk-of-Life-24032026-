-- Create enum for contact category
CREATE TYPE contact_category AS ENUM ('master', 'international', 'christian');

-- Add category column to master_contacts
ALTER TABLE master_contacts ADD COLUMN category contact_category DEFAULT 'master';

-- Update existing Christian organizations
UPDATE master_contacts 
SET category = 'christian' 
WHERE source_system = 'church_list';

-- Update Salesforce contacts as master
UPDATE master_contacts 
SET category = 'master' 
WHERE source_system = 'salesforce';