-- Fix audit_logs_view to use SECURITY INVOKER mode
DROP VIEW IF EXISTS audit_logs_view;

CREATE VIEW audit_logs_view
  WITH (security_invoker=on)
AS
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

-- This view will now respect RLS policies and use the permissions of the querying user