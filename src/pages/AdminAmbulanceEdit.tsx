import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Send, Shield, Loader2 } from "lucide-react";
import logoHeaderCta from "@/assets/logo-header-cta.png";

export default function AdminAmbulanceEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    request_date: new Date().toISOString().split('T')[0],
    trip_date: '',
    trip_time: '',
    return_time: '',
    patient_name: '',
    patient_id: '',
    patient_phone: '',
    patient_phone_secondary: '',
    pickup_address: '',
    pickup_has_elevator: false,
    needs_wheelchair: false,
    needs_oxygen: false,
    needs_waiting: false,
    family_name_for_waiting: '',
    ambulance_waiting_required: false,
    medical_equipment: {
      adjustable_bed: false,
      oxygen_system: false,
      monitor: false,
      iv_kit: false,
      catheter_kit: false,
      suction: false,
      support_pillows: false,
    },
    required_medications: {
      morphine: false,
      midazolam: false,
      ondansetron: false,
      atropine: false,
      dexamethasone: false,
    },
    medical_team_notes: '',
    known_medical_risks: '',
    palliative_medical_file: false,
    case_description: '',
    destination_address: '',
    round_trip: true,
    contact_person_name: '',
    contact_person_relation: '',
    contact_person_phone: '',
    contact_person_id: '',
    escort_name: '',
    escort_relation: '',
    escort_id: '',
    escort_phone: '',
    escort_phone_secondary: '',
    escort_email: '',
    escort_notes: '',
    escort_pickup_same_location: true,
    escort_pickup_address: '',
    service_type: 'palliative',
    coordinator_type: '',
    coordinator_name: '',
    additional_notes: '',
    status: 'pending',
  });

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!isCheckingAuth) {
      loadRequest();
    }
  }, [isCheckingAuth, id]);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        toast({ title: "נדרש אימות", description: "מפנה לדף התחברות...", variant: "destructive" });
        navigate('/staff/login');
        return;
      }

      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .in('role', ['admin', 'staff'])
        .maybeSingle();

      if (roleError || !roleData) {
        toast({ title: "אין הרשאות", description: "אין לך הרשאות גישה לדף זה", variant: "destructive" });
        navigate('/');
        return;
      }
    } catch (error) {
      console.error('Authentication error:', error);
      navigate('/staff/login');
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const loadRequest = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('ambulance_requests')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      if (!data) {
        toast({ title: "בקשה לא נמצאה", variant: "destructive" });
        navigate('/admin/ambulance');
        return;
      }

      // Check if request is already completed - don't allow editing
      if (data.status === 'completed') {
        toast({ 
          title: "לא ניתן לערוך", 
          description: "בקשה שבוצעה לא ניתנת לעריכה", 
          variant: "destructive" 
        });
        navigate(`/admin/ambulance/${id}`);
        return;
      }

      // Map database fields to form data
      setFormData({
        request_date: data.request_date || new Date().toISOString().split('T')[0],
        trip_date: data.trip_date || '',
        trip_time: data.trip_time || '',
        return_time: data.return_time || '',
        patient_name: data.patient_name || '',
        patient_id: data.patient_id || '',
        patient_phone: data.patient_phone || '',
        patient_phone_secondary: data.patient_phone_secondary || '',
        pickup_address: data.pickup_address || '',
        pickup_has_elevator: data.pickup_has_elevator || false,
        needs_wheelchair: data.needs_wheelchair || false,
        needs_oxygen: data.needs_oxygen || false,
        needs_waiting: data.needs_waiting || false,
        family_name_for_waiting: data.family_name_for_waiting || '',
        ambulance_waiting_required: data.ambulance_waiting_required || false,
        medical_equipment: {
          adjustable_bed: data.medical_equipment_adjustable_bed || false,
          oxygen_system: data.medical_equipment_oxygen_system || false,
          monitor: data.medical_equipment_monitor || false,
          iv_kit: data.medical_equipment_iv_kit || false,
          catheter_kit: data.medical_equipment_catheter_kit || false,
          suction: data.medical_equipment_suction || false,
          support_pillows: data.medical_equipment_support_pillows || false,
        },
        required_medications: {
          morphine: data.required_medications_morphine || false,
          midazolam: data.required_medications_midazolam || false,
          ondansetron: data.required_medications_ondansetron || false,
          atropine: data.required_medications_atropine || false,
          dexamethasone: data.required_medications_dexamethasone || false,
        },
        medical_team_notes: data.medical_team_notes || '',
        known_medical_risks: data.known_medical_risks || '',
        palliative_medical_file: data.palliative_medical_file || false,
        case_description: data.case_description || '',
        destination_address: data.destination_address || '',
        round_trip: data.round_trip ?? true,
        contact_person_name: data.contact_person_name || '',
        contact_person_relation: data.contact_person_relation || '',
        contact_person_phone: data.contact_person_phone || '',
        contact_person_id: data.contact_person_id || '',
        escort_name: data.escort_name || '',
        escort_relation: data.escort_relation || '',
        escort_id: data.escort_id || '',
        escort_phone: data.escort_phone || '',
        escort_phone_secondary: data.escort_phone_secondary || '',
        escort_email: data.escort_email || '',
        escort_notes: data.escort_notes || '',
        escort_pickup_same_location: data.escort_pickup_same_location ?? true,
        escort_pickup_address: data.escort_pickup_address || '',
        service_type: data.service_type || 'palliative',
        coordinator_type: data.coordinator_type || '',
        coordinator_name: data.coordinator_name || '',
        additional_notes: data.additional_notes || '',
        status: data.status || 'pending',
      });
    } catch (error) {
      console.error('Error loading request:', error);
      toast({ title: "שגיאה בטעינת הבקשה", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent, sendWhatsApp = false) => {
    e.preventDefault();
    
    // Validate required fields
    const requiredFields = [
      { value: formData.trip_date?.trim(), label: 'תאריך הסעה' },
      { value: formData.trip_time?.trim(), label: 'שעת איסוף' },
      { value: formData.patient_name?.trim(), label: 'שם מטופל' },
      { value: formData.patient_id?.trim(), label: 'תעודת זהות מטופל' },
      { value: formData.pickup_address?.trim(), label: 'כתובת איסוף' },
      { value: formData.destination_address?.trim(), label: 'כתובת יעד' },
      { value: formData.contact_person_name?.trim(), label: 'שם איש קשר' },
      { value: formData.contact_person_relation?.trim(), label: 'קשר ישיר של איש קשר' },
      { value: formData.contact_person_phone?.trim(), label: 'טלפון איש קשר' },
      { value: formData.contact_person_id?.trim(), label: 'תעודת זהות איש קשר' },
    ];

    const missingFields = requiredFields.filter(field => !field.value);
    
    if (missingFields.length > 0) {
      const missingFieldNames = missingFields.map(f => f.label).join(', ');
      toast({
        title: "שדות חובה חסרים",
        description: `יש למלא את השדות הבאים: ${missingFieldNames}`,
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Transform nested objects to flat structure for database
      const dbData = {
        request_date: formData.request_date,
        trip_date: formData.trip_date,
        trip_time: formData.trip_time,
        return_time: formData.return_time,
        patient_name: formData.patient_name,
        patient_id: formData.patient_id,
        patient_phone: formData.patient_phone,
        patient_phone_secondary: formData.patient_phone_secondary,
        pickup_address: formData.pickup_address,
        pickup_has_elevator: formData.pickup_has_elevator,
        needs_wheelchair: formData.needs_wheelchair,
        needs_oxygen: formData.needs_oxygen,
        needs_waiting: formData.needs_waiting,
        family_name_for_waiting: formData.family_name_for_waiting,
        ambulance_waiting_required: formData.ambulance_waiting_required,
        destination_address: formData.destination_address,
        round_trip: formData.round_trip,
        contact_person_name: formData.contact_person_name,
        contact_person_relation: formData.contact_person_relation,
        contact_person_phone: formData.contact_person_phone,
        contact_person_id: formData.contact_person_id,
        escort_name: formData.escort_name,
        escort_relation: formData.escort_relation,
        escort_id: formData.escort_id,
        escort_phone: formData.escort_phone,
        escort_phone_secondary: formData.escort_phone_secondary,
        escort_email: formData.escort_email,
        escort_notes: formData.escort_notes,
        escort_pickup_same_location: formData.escort_pickup_same_location,
        escort_pickup_address: formData.escort_pickup_address,
        service_type: formData.service_type,
        coordinator_type: formData.coordinator_type,
        coordinator_name: formData.coordinator_name,
        additional_notes: formData.additional_notes,
        medical_equipment_adjustable_bed: formData.medical_equipment.adjustable_bed,
        medical_equipment_oxygen_system: formData.medical_equipment.oxygen_system,
        medical_equipment_monitor: formData.medical_equipment.monitor,
        medical_equipment_iv_kit: formData.medical_equipment.iv_kit,
        medical_equipment_catheter_kit: formData.medical_equipment.catheter_kit,
        medical_equipment_suction: formData.medical_equipment.suction,
        medical_equipment_support_pillows: formData.medical_equipment.support_pillows,
        required_medications_morphine: formData.required_medications.morphine,
        required_medications_midazolam: formData.required_medications.midazolam,
        required_medications_ondansetron: formData.required_medications.ondansetron,
        required_medications_atropine: formData.required_medications.atropine,
        required_medications_dexamethasone: formData.required_medications.dexamethasone,
        medical_team_notes: formData.medical_team_notes,
        known_medical_risks: formData.known_medical_risks,
        palliative_medical_file: formData.palliative_medical_file,
        case_description: formData.case_description,
        status: formData.status,
      };
      
      const { error } = await supabase
        .from('ambulance_requests')
        .update(dbData)
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "הבקשה עודכנה",
        description: "בקשת ההסעה עודכנה בהצלחה",
      });

      if (sendWhatsApp) {
        setIsSending(true);
        const { data, error: sendError } = await supabase.functions.invoke('send-ambulance-request', {
          body: { requestId: id },
        });

        if (sendError) throw sendError;

        if (data?.victoriaUrl && data?.aylonUrl) {
          await navigator.clipboard.writeText(data.victoriaUrl).catch(() => {});
          
          toast({
            title: "✅ הבקשה עודכנה",
            description: (
              <div className="space-y-2">
                <p className="font-semibold">לחץ על הקישורים לשליחה בווטסאפ:</p>
                <a 
                  href={data.victoriaUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-blue-400 hover:text-blue-300 underline"
                >
                  📱 שלח לויקטוריה
                </a>
                <a 
                  href={data.aylonUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-blue-400 hover:text-blue-300 underline"
                >
                  📱 שלח לאיילון
                </a>
              </div>
            ),
            duration: 15000,
          });

          try {
            window.open(data.victoriaUrl, '_blank');
          } catch (e) {
            console.log('Could not auto-open WhatsApp link');
          }
        }
      }

      navigate('/admin/ambulance');
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה בעדכון הבקשה",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setIsSending(false);
    }
  };

  if (isCheckingAuth || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 text-primary mx-auto animate-spin" />
          <p className="text-muted-foreground">
            {isCheckingAuth ? 'בודק הרשאות...' : 'טוען בקשה...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6" dir="rtl">
      <div className="container mx-auto max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/admin/ambulance')}
          className="mb-4"
        >
          <ArrowRight className="ml-2 h-4 w-4" />
          חזרה לרשימה
        </Button>

        <Card className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <img src={logoHeaderCta} alt="משעול החיים" className="h-16" />
            <span className="text-2xl font-bold">×</span>
            <img src="/partners/yossi-ambulance-logo.png" alt="יוסי אמבולנס" className="h-16" />
          </div>
          <h1 className="text-2xl font-bold mb-6">עריכת בקשת הסעה - יוסי אמבולנס</h1>
          
          <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
            {/* Trip Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי ההסעה</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="trip_date">תאריך הסעה *</Label>
                  <Input
                    id="trip_date"
                    type="date"
                    value={formData.trip_date}
                    onChange={(e) => setFormData({ ...formData, trip_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="trip_time">שעת איסוף *</Label>
                  <Input
                    id="trip_time"
                    type="time"
                    value={formData.trip_time}
                    onChange={(e) => setFormData({ ...formData, trip_time: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="return_time">שעת חזרה (אופציונלי)</Label>
                  <Input
                    id="return_time"
                    type="time"
                    value={formData.return_time}
                    onChange={(e) => setFormData({ ...formData, return_time: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id="ambulance_waiting_required"
                  checked={formData.ambulance_waiting_required}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, ambulance_waiting_required: checked as boolean })
                  }
                />
                <Label htmlFor="ambulance_waiting_required">יש צורך בהמתנת האמבולנס</Label>
              </div>
            </div>

            {/* Status */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">סטטוס הבקשה</h2>
              <div>
                <Label htmlFor="status">סטטוס</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">ממתין</SelectItem>
                    <SelectItem value="approved">אושר</SelectItem>
                    <SelectItem value="cancelled">בוטל</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Case/Wish/Request Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי המקרה/משאלה/בקשה</h2>
              
              <div>
                <Label htmlFor="case_description">תיאור המקרה/משאלה (אופציונלי)</Label>
                <Textarea
                  id="case_description"
                  value={formData.case_description}
                  onChange={(e) => setFormData({ ...formData, case_description: e.target.value })}
                  rows={4}
                  placeholder="תאר את המצב הרפואי, המשאלה או הבקשה המיוחדת..."
                />
              </div>
            </div>

            {/* Patient Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי המטופל</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient_name">שם מלא *</Label>
                  <Input
                    id="patient_name"
                    value={formData.patient_name}
                    onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patient_id">תעודת זהות *</Label>
                  <Input
                    id="patient_id"
                    value={formData.patient_id}
                    onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patient_phone">טלפון (אופציונלי)</Label>
                  <Input
                    id="patient_phone"
                    type="tel"
                    value={formData.patient_phone}
                    onChange={(e) => setFormData({ ...formData, patient_phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="patient_phone_secondary">טלפון נוסף (אופציונלי)</Label>
                  <Input
                    id="patient_phone_secondary"
                    type="tel"
                    value={formData.patient_phone_secondary}
                    onChange={(e) => setFormData({ ...formData, patient_phone_secondary: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Escort */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי המלווה (אופציונלי)</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="escort_name">שם מלא</Label>
                  <Input
                    id="escort_name"
                    value={formData.escort_name}
                    onChange={(e) => setFormData({ ...formData, escort_name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="escort_relation">קרבה למטופל</Label>
                  <Select
                    value={formData.escort_relation}
                    onValueChange={(value) => setFormData({ ...formData, escort_relation: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="בחר קרבה" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spouse">בן/בת זוג</SelectItem>
                      <SelectItem value="child">בן/בת</SelectItem>
                      <SelectItem value="grandchild">נכד/ה</SelectItem>
                      <SelectItem value="family">בן משפחה</SelectItem>
                      <SelectItem value="friend">חבר</SelectItem>
                      <SelectItem value="guardian">אפוטרופוס</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="escort_id">תעודת זהות</Label>
                  <Input
                    id="escort_id"
                    value={formData.escort_id}
                    onChange={(e) => setFormData({ ...formData, escort_id: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="escort_phone">טלפון</Label>
                  <Input
                    id="escort_phone"
                    type="tel"
                    value={formData.escort_phone}
                    onChange={(e) => setFormData({ ...formData, escort_phone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="escort_phone_secondary">טלפון נוסף</Label>
                  <Input
                    id="escort_phone_secondary"
                    type="tel"
                    value={formData.escort_phone_secondary}
                    onChange={(e) => setFormData({ ...formData, escort_phone_secondary: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="escort_email">כתובת מייל</Label>
                  <Input
                    id="escort_email"
                    type="email"
                    value={formData.escort_email}
                    onChange={(e) => setFormData({ ...formData, escort_email: e.target.value })}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="escort_notes">הערות</Label>
                <Textarea
                  id="escort_notes"
                  value={formData.escort_notes}
                  onChange={(e) => setFormData({ ...formData, escort_notes: e.target.value })}
                  rows={2}
                />
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">מיקומים</h2>
              
              <div>
                <Label htmlFor="pickup_address">כתובת איסוף *</Label>
                <Input
                  id="pickup_address"
                  value={formData.pickup_address}
                  onChange={(e) => setFormData({ ...formData, pickup_address: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id="pickup_has_elevator"
                  checked={formData.pickup_has_elevator}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, pickup_has_elevator: checked as boolean })
                  }
                />
                <Label htmlFor="pickup_has_elevator">יש מעלית</Label>
              </div>

              <div>
                <Label htmlFor="destination_address">יעד *</Label>
                <Input
                  id="destination_address"
                  value={formData.destination_address}
                  onChange={(e) => setFormData({ ...formData, destination_address: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id="round_trip"
                  checked={formData.round_trip}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, round_trip: checked as boolean })
                  }
                />
                <Label htmlFor="round_trip">הסעה הלוך וחזור</Label>
              </div>
            </div>

            {/* Medical Needs */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">צרכים רפואיים</h2>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="needs_wheelchair"
                    checked={formData.needs_wheelchair}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, needs_wheelchair: checked as boolean })
                    }
                  />
                  <Label htmlFor="needs_wheelchair">כיסא גלגלים</Label>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="needs_oxygen"
                    checked={formData.needs_oxygen}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, needs_oxygen: checked as boolean })
                    }
                  />
                  <Label htmlFor="needs_oxygen">חיבור לחמצן</Label>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="needs_waiting"
                    checked={formData.needs_waiting}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, needs_waiting: checked as boolean })
                    }
                  />
                  <Label htmlFor="needs_waiting">המתנה עם המטופל</Label>
                </div>

                {formData.needs_waiting && (
                  <div className="mr-6">
                    <Label htmlFor="family_name_for_waiting">שם משפחה להמתנה (אופציונלי)</Label>
                    <Input
                      id="family_name_for_waiting"
                      value={formData.family_name_for_waiting}
                      onChange={(e) => setFormData({ ...formData, family_name_for_waiting: e.target.value })}
                    />
                  </div>
                )}

                {/* Medical Equipment */}
                <div className="mt-4 pt-4 border-t">
                  <h3 className="text-md font-semibold mb-3">ציוד רפואי נדרש</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="adjustable_bed"
                        checked={formData.medical_equipment.adjustable_bed}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, adjustable_bed: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="adjustable_bed" className="text-sm">מיטה מתכווננת / אלונקה מרופדת</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="oxygen_system"
                        checked={formData.medical_equipment.oxygen_system}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, oxygen_system: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="oxygen_system" className="text-sm">מיכל חמצן ומערכת הזנה</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="monitor"
                        checked={formData.medical_equipment.monitor}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, monitor: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="monitor" className="text-sm">מוניטור / סטורציה ניידת</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="iv_kit"
                        checked={formData.medical_equipment.iv_kit}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, iv_kit: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="iv_kit" className="text-sm">ערכת עירוי ותרופות פליאטיביות</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="catheter_kit"
                        checked={formData.medical_equipment.catheter_kit}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, catheter_kit: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="catheter_kit" className="text-sm">שקיות שתן / קתטר נייד וציוד סניטרי</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="suction"
                        checked={formData.medical_equipment.suction}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, suction: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="suction" className="text-sm">ערכת יניקה (Suction)</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="support_pillows"
                        checked={formData.medical_equipment.support_pillows}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            medical_equipment: { ...formData.medical_equipment, support_pillows: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="support_pillows" className="text-sm">כריות תמיכה (ראש, גב, רגליים)</Label>
                    </div>
                  </div>
                </div>

                {/* Required Medications */}
                <div className="mt-4 pt-4 border-t">
                  <h3 className="text-md font-semibold mb-3">תרופות נדרשות (בפיקוח רופא)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="morphine"
                        checked={formData.required_medications.morphine}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            required_medications: { ...formData.required_medications, morphine: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="morphine" className="text-sm">מורפין / אוקסיקודון (כאב ונשימה)</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="midazolam"
                        checked={formData.required_medications.midazolam}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            required_medications: { ...formData.required_medications, midazolam: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="midazolam" className="text-sm">מידזולם (חרדה וסבל נשימתי)</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="ondansetron"
                        checked={formData.required_medications.ondansetron}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            required_medications: { ...formData.required_medications, ondansetron: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="ondansetron" className="text-sm">Ondansetron / Primperan (בחילות)</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="atropine"
                        checked={formData.required_medications.atropine}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            required_medications: { ...formData.required_medications, atropine: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="atropine" className="text-sm">אטרופין טיפות (הפרשות נשימתיות)</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id="dexamethasone"
                        checked={formData.required_medications.dexamethasone}
                        onCheckedChange={(checked) => 
                          setFormData({ 
                            ...formData, 
                            required_medications: { ...formData.required_medications, dexamethasone: checked as boolean }
                          })
                        }
                      />
                      <Label htmlFor="dexamethasone" className="text-sm">דקסמטזון / פרדניזון (בצקת או כאב דלקתי)</Label>
                    </div>
                  </div>
                </div>

                {/* Medical Team */}
                <div className="mt-4 pt-4 border-t">
                  <Label htmlFor="medical_team_notes">צוות מלווה נדרש (אופציונלי)</Label>
                  <Textarea
                    id="medical_team_notes"
                    value={formData.medical_team_notes}
                    onChange={(e) => setFormData({ ...formData, medical_team_notes: e.target.value })}
                    placeholder="למשל: פרמדיק/ית פליאטיבי/ת, מלווה רגשי, פסיכולוג וכו'"
                    rows={2}
                  />
                </div>

                {/* Known Medical Risks */}
                <div className="mt-4 pt-4 border-t">
                  <Label htmlFor="known_medical_risks">סיכונים רפואיים ידועים (אופציונלי)</Label>
                  <Textarea
                    id="known_medical_risks"
                    value={formData.known_medical_risks}
                    onChange={(e) => setFormData({ ...formData, known_medical_risks: e.target.value })}
                    placeholder="למשל: COPD, סרטן ריאה, CHF, ירידת לחץ דם, קוצר נשימה פתאומי וכו'"
                    rows={3}
                  />
                </div>

                {/* Palliative Medical File */}
                <div className="mt-4 pt-4 border-t flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="palliative_medical_file"
                    checked={formData.palliative_medical_file}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, palliative_medical_file: checked as boolean })
                    }
                  />
                  <Label htmlFor="palliative_medical_file" className="font-semibold">
                    יש להכין תיק רפואי פליאטיבי לדרך
                  </Label>
                </div>
              </div>
            </div>

            {/* Contact Person */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">איש קשר בזמן האירוע</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contact_person_name">שם מלא *</Label>
                  <Input
                    id="contact_person_name"
                    value={formData.contact_person_name}
                    onChange={(e) => setFormData({ ...formData, contact_person_name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contact_person_relation">קשר ישיר בזמן פעילות יוסי אמבולנס *</Label>
                  <Input
                    id="contact_person_relation"
                    value={formData.contact_person_relation}
                    onChange={(e) => setFormData({ ...formData, contact_person_relation: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contact_person_phone">טלפון *</Label>
                  <Input
                    id="contact_person_phone"
                    type="tel"
                    value={formData.contact_person_phone}
                    onChange={(e) => setFormData({ ...formData, contact_person_phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contact_person_id">תעודת זהות *</Label>
                  <Input
                    id="contact_person_id"
                    value={formData.contact_person_id}
                    onChange={(e) => setFormData({ ...formData, contact_person_id: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Service Type */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold border-b pb-2">סוג שירות</h2>
              
              <div>
                <Label htmlFor="service_type">סוג שירות</Label>
                <Select
                  value={formData.service_type}
                  onValueChange={(value) => setFormData({ ...formData, service_type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="palliative">פליאטיבי</SelectItem>
                    <SelectItem value="icu">נט"ן (טיפול נמרץ)</SelectItem>
                    <SelectItem value="other">אחר</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.service_type === 'palliative' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="coordinator_type">תפקיד רכז</Label>
                    <Input
                      id="coordinator_type"
                      placeholder="אחות / עו''ס"
                      value={formData.coordinator_type}
                      onChange={(e) => setFormData({ ...formData, coordinator_type: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="coordinator_name">שם רכז</Label>
                    <Input
                      id="coordinator_name"
                      value={formData.coordinator_name}
                      onChange={(e) => setFormData({ ...formData, coordinator_name: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Additional Notes */}
            <div>
              <Label htmlFor="additional_notes">הערות נוספות</Label>
              <Textarea
                id="additional_notes"
                value={formData.additional_notes}
                onChange={(e) => setFormData({ ...formData, additional_notes: e.target.value })}
                rows={4}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/ambulance')}
              >
                ביטול
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'שומר...' : 'שמור שינויים'}
              </Button>
              <Button
                type="button"
                onClick={(e) => handleSubmit(e, true)}
                disabled={isSubmitting || isSending}
                className="bg-green-600 hover:bg-green-700"
              >
                <Send className="ml-2 h-4 w-4" />
                {isSending ? 'שולח...' : 'שמור ושלח לווטסאפ'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
