-- Create audit log table
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  table_name text NOT NULL,
  record_id uuid NOT NULL,
  action text NOT NULL CHECK (action IN ('INSERT', 'UPDATE', 'DELETE')),
  user_id uuid REFERENCES auth.users(id),
  user_email text,
  old_data jsonb,
  new_data jsonb,
  changed_fields text[],
  ip_address text,
  user_agent text
);

-- Add index for better query performance
CREATE INDEX idx_audit_logs_table_name ON public.audit_logs(table_name);
CREATE INDEX idx_audit_logs_record_id ON public.audit_logs(record_id);
CREATE INDEX idx_audit_logs_user_id ON public.audit_logs(user_id);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_action ON public.audit_logs(action);

-- Enable RLS
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Policy: Only staff can view audit logs
CREATE POLICY "Staff can view all audit logs"
ON public.audit_logs
FOR SELECT
USING (is_staff(auth.uid()));

-- Policy: System can insert audit logs (using service role)
CREATE POLICY "Service role can insert audit logs"
ON public.audit_logs
FOR INSERT
WITH CHECK (true);

-- Create function to log changes
CREATE OR REPLACE FUNCTION public.log_audit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  changed_fields text[];
  old_json jsonb;
  new_json jsonb;
BEGIN
  -- Convert OLD and NEW to jsonb
  IF TG_OP = 'DELETE' THEN
    old_json := to_jsonb(OLD);
    new_json := NULL;
  ELSIF TG_OP = 'INSERT' THEN
    old_json := NULL;
    new_json := to_jsonb(NEW);
  ELSE
    old_json := to_jsonb(OLD);
    new_json := to_jsonb(NEW);
    
    -- Find changed fields
    SELECT array_agg(key)
    INTO changed_fields
    FROM jsonb_each(new_json)
    WHERE new_json->key IS DISTINCT FROM old_json->key;
  END IF;

  -- Insert audit log
  INSERT INTO public.audit_logs (
    table_name,
    record_id,
    action,
    user_id,
    user_email,
    old_data,
    new_data,
    changed_fields
  ) VALUES (
    TG_TABLE_NAME,
    COALESCE(NEW.id, OLD.id),
    TG_OP,
    auth.uid(),
    auth.email(),
    old_json,
    new_json,
    changed_fields
  );

  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  ELSE
    RETURN NEW;
  END IF;
END;
$$;

-- Add audit triggers to important tables
CREATE TRIGGER audit_ambulance_requests
  AFTER INSERT OR UPDATE OR DELETE ON public.ambulance_requests
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_conversations
  AFTER INSERT OR UPDATE OR DELETE ON public.conversations
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_patient_support_agreements
  AFTER INSERT OR UPDATE OR DELETE ON public.patient_support_agreements
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_confidentiality_forms
  AFTER INSERT OR UPDATE OR DELETE ON public.confidentiality_forms
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_user_roles
  AFTER INSERT OR UPDATE OR DELETE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_staff_profiles
  AFTER INSERT OR UPDATE OR DELETE ON public.staff_profiles
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_testimonials
  AFTER INSERT OR UPDATE OR DELETE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_newsletters
  AFTER INSERT OR UPDATE OR DELETE ON public.newsletters
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_moments_stories
  AFTER INSERT OR UPDATE OR DELETE ON public.moments_stories
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

CREATE TRIGGER audit_memory_stories
  AFTER INSERT OR UPDATE OR DELETE ON public.memory_stories
  FOR EACH ROW EXECUTE FUNCTION public.log_audit();

-- Create view for easy audit log viewing
CREATE OR REPLACE VIEW public.audit_logs_view AS
SELECT 
  al.id,
  al.created_at,
  al.table_name,
  al.record_id,
  al.action,
  al.user_email,
  al.changed_fields,
  al.old_data,
  al.new_data
FROM public.audit_logs al
ORDER BY al.created_at DESC;

-- Comment on table
COMMENT ON TABLE public.audit_logs IS 'Audit trail for all database changes - for internal review and external audits';