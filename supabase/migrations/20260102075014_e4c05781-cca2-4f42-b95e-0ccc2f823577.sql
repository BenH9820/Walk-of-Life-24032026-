-- Grant permissions on confidentiality_forms to anon and authenticated users
GRANT INSERT ON public.confidentiality_forms TO anon, authenticated;
GRANT SELECT ON public.confidentiality_forms TO authenticated;

-- Grant permissions on volunteer_registrations to anon and authenticated users
GRANT INSERT ON public.volunteer_registrations TO anon, authenticated;
GRANT SELECT ON public.volunteer_registrations TO authenticated;

-- Grant permissions on form_submissions_log
GRANT INSERT, SELECT ON public.form_submissions_log TO anon, authenticated;