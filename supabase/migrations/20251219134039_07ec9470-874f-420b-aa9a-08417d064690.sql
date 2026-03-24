
-- Rename salesforce_contacts to contacts
ALTER TABLE salesforce_contacts RENAME TO contacts;

-- Drop the old additional_contacts table
DROP TABLE IF EXISTS additional_contacts;

-- Update RLS policies with new names
DROP POLICY IF EXISTS "Staff can view all Salesforce contacts" ON contacts;
DROP POLICY IF EXISTS "Staff can insert Salesforce contacts" ON contacts;
DROP POLICY IF EXISTS "Staff can update Salesforce contacts" ON contacts;
DROP POLICY IF EXISTS "Staff can delete Salesforce contacts" ON contacts;

CREATE POLICY "Staff can view all contacts" ON contacts FOR SELECT USING (is_staff(auth.uid()));
CREATE POLICY "Staff can insert contacts" ON contacts FOR INSERT WITH CHECK (is_staff(auth.uid()));
CREATE POLICY "Staff can update contacts" ON contacts FOR UPDATE USING (is_staff(auth.uid()));
CREATE POLICY "Staff can delete contacts" ON contacts FOR DELETE USING (is_staff(auth.uid()));
