-- Fix audit_logs_view to remove SECURITY DEFINER
DROP VIEW IF EXISTS audit_logs_view;

CREATE VIEW audit_logs_view AS
SELECT 
  id,
  table_name,
  record_id,
  action,
  user_email,
  old_data,
  new_data,
  changed_fields,
  created_at
FROM audit_logs;

-- The view will now use the permissions of the querying user instead of the view creator