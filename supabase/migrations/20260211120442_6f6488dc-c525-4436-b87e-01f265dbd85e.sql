
-- Function to create broadcast notification for staff
CREATE OR REPLACE FUNCTION public.notify_staff_broadcast()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _title TEXT;
  _message TEXT;
  _type TEXT;
  _link TEXT;
BEGIN
  -- Determine notification based on source table
  CASE TG_TABLE_NAME
    WHEN 'wish_applications' THEN
      _title := 'משאלה חדשה התקבלה';
      _message := 'משאלה חדשה נוספה למערכת: ' || COALESCE(NEW.patient_name, 'לא צוין');
      _type := 'wish';
      _link := '/staff/wishes';
    
    WHEN 'ambulance_requests' THEN
      _title := 'בקשת אמבולנס חדשה';
      _message := 'בקשת הסעה חדשה עבור ' || COALESCE(NEW.patient_name, 'לא צוין') || ' בתאריך ' || NEW.trip_date;
      _type := 'ambulance';
      _link := '/admin/ambulance';
    
    WHEN 'family_feedback_surveys' THEN
      _title := 'משוב משפחה חדש';
      _message := 'משוב חדש התקבל ממשפחה';
      _type := 'feedback';
      _link := '/staff/feedback';
    
    WHEN 'institutional_feedback' THEN
      _title := 'משוב מוסדי חדש';
      _message := 'משוב מוסדי חדש מ-' || COALESCE(NEW.institution_name, NEW.institution_type);
      _type := 'feedback';
      _link := '/admin/institutional-feedback';
    
    WHEN 'events' THEN
      _title := 'אירוע חדש נוצר';
      _message := 'אירוע חדש מסוג ' || NEW.event_type || ' נוסף למערכת';
      _type := 'info';
      _link := '/events-management';
    
    WHEN 'doctor_approvals' THEN
      _title := 'אישור רופא חדש';
      _message := 'אישור רופא התקבל עבור מטופל ' || COALESCE(NEW.patient_name, 'לא צוין');
      _type := 'success';
      _link := '/admin/doctor-approvals';
    
    WHEN 'donors' THEN
      _title := 'תורם חדש נרשם';
      _message := COALESCE(NEW.full_name, 'תורם') || ' - ' || COALESCE(NEW.donation_type, 'תרומה');
      _type := 'success';
      _link := '/admin/donors';
    
    WHEN 'in_kind_donations' THEN
      _title := 'תרומה בעין חדשה';
      _message := 'תרומה בעין חדשה מ-' || COALESCE(NEW.first_name || ' ' || NEW.last_name, 'לא צוין');
      _type := 'info';
      _link := '/admin/in-kind-donations';
    
    ELSE
      _title := 'עדכון חדש';
      _message := 'רשומה חדשה נוספה ל-' || TG_TABLE_NAME;
      _type := 'info';
      _link := '/staff/portal';
  END CASE;

  -- Insert broadcast notification
  INSERT INTO public.staff_notifications (title, message, type, is_broadcast, link_url)
  VALUES (_title, _message, _type, true, _link);

  RETURN NEW;
END;
$$;

-- Trigger for new wish applications
CREATE TRIGGER notify_new_wish
AFTER INSERT ON public.wish_applications
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new ambulance requests
CREATE TRIGGER notify_new_ambulance
AFTER INSERT ON public.ambulance_requests
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new family feedback
CREATE TRIGGER notify_new_family_feedback
AFTER INSERT ON public.family_feedback_surveys
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new institutional feedback
CREATE TRIGGER notify_new_institutional_feedback
AFTER INSERT ON public.institutional_feedback
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new events
CREATE TRIGGER notify_new_event
AFTER INSERT ON public.events
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new doctor approvals
CREATE TRIGGER notify_new_doctor_approval
AFTER INSERT ON public.doctor_approvals
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new donors
CREATE TRIGGER notify_new_donor
AFTER INSERT ON public.donors
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();

-- Trigger for new in-kind donations
CREATE TRIGGER notify_new_inkind
AFTER INSERT ON public.in_kind_donations
FOR EACH ROW
EXECUTE FUNCTION public.notify_staff_broadcast();
