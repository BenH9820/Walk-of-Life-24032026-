-- Create a function to get contact stats efficiently
CREATE OR REPLACE FUNCTION public.get_master_contacts_stats(
  _search text DEFAULT NULL,
  _relationship_type text DEFAULT NULL,
  _source_system text DEFAULT NULL
)
RETURNS TABLE(
  total_count bigint,
  with_email_count bigint,
  organizations_count bigint,
  donors_count bigint
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(*)::bigint as total_count,
    COUNT(mc.email_primary)::bigint as with_email_count,
    COUNT(DISTINCT mc.organization_name)::bigint as organizations_count,
    COUNT(DISTINCT dp.contact_id)::bigint as donors_count
  FROM master_contacts mc
  LEFT JOIN donor_profiles dp ON mc.id = dp.contact_id
  WHERE mc.is_active = true
    AND (_search IS NULL OR (
      mc.full_name ILIKE '%' || _search || '%' OR 
      mc.email_primary ILIKE '%' || _search || '%' OR 
      mc.organization_name ILIKE '%' || _search || '%'
    ))
    AND (_relationship_type IS NULL OR mc.relationship_type::text = _relationship_type)
    AND (_source_system IS NULL OR mc.source_system::text = _source_system);
END;
$$;