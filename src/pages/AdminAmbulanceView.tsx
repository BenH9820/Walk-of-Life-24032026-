import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Send, Edit, Shield, Mail, MessageCircle } from "lucide-react";
import { toast as sonnerToast } from "sonner";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function AdminAmbulanceView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [isSendingFeedback, setIsSendingFeedback] = useState(false);
  const [status, setStatus] = useState('');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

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

  const { data: request, isLoading, refetch } = useQuery({
    queryKey: ['ambulance-request', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ambulance_requests')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      if (!data) throw new Error('Request not found');
      return data;
    },
  });

  useEffect(() => {
    if (request) {
      setStatus(request.status);
    }
  }, [request]);

  const handleSendWhatsApp = async () => {
    try {
      setIsSending(true);
      
      const { data, error } = await supabase.functions.invoke('send-ambulance-request', {
        body: { requestId: id },
      });

      if (error) throw error;

      if (data?.victoriaUrl && data?.aylonUrl) {
        window.open(data.victoriaUrl, '_blank');
        setTimeout(() => {
          window.open(data.aylonUrl, '_blank');
        }, 1000);

        toast({
          title: "הודעות נשלחו",
          description: "הודעות הווטסאפ נשלחו לויקטוריה ולאיילון",
        });

        refetch();
      }
    } catch (error) {
      console.error('Error sending WhatsApp:', error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה בשליחת ההודעות",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const { error } = await supabase
        .from('ambulance_requests')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      setStatus(newStatus);
      toast({
        title: "סטטוס עודכן",
        description: "הסטטוס עודכן בהצלחה",
      });
      refetch();
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה בעדכון הסטטוס",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      pending: { label: "ממתין", variant: "outline" },
      approved: { label: "אושר", variant: "default" },
      completed: { label: "בוצע", variant: "secondary" },
      cancelled: { label: "בוטל", variant: "destructive" },
    };

    const config = variants[status] || variants.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Shield className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">בודק הרשאות...</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center py-8">טוען...</div>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="min-h-screen bg-background p-6" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center py-8">בקשה לא נמצאה</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6" dir="rtl">
      <div className="container mx-auto max-w-4xl">
        <div className="flex justify-between items-center mb-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/admin/ambulance')}
          >
            <ArrowRight className="ml-2 h-4 w-4" />
            חזרה לרשימה
          </Button>
          
          <div className="flex gap-2">
            {request.status !== 'completed' && (
              <Button
                variant="outline"
                onClick={() => navigate(`/admin/ambulance/${id}/edit`)}
              >
                <Edit className="ml-2 h-4 w-4" />
                ערוך בקשה
              </Button>
            )}
            <Button
              onClick={handleSendWhatsApp}
              disabled={isSending}
              className="bg-green-600 hover:bg-green-700"
            >
              <Send className="ml-2 h-4 w-4" />
              {isSending ? 'שולח...' : 'שלח לווטסאפ'}
            </Button>
          </div>
        </div>

        <Card className="p-6 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold mb-2">בקשת הסעה #{request.id.slice(0, 8)}</h1>
              <p className="text-muted-foreground">
                נוצר: {format(new Date(request.created_at), 'dd/MM/yyyy HH:mm', { locale: he })}
              </p>
            </div>
            <div className="space-y-2">
              {getStatusBadge(request.status)}
              <div className="mt-2">
                <Label>עדכון סטטוס</Label>
                <Select value={status} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">ממתין</SelectItem>
                    <SelectItem value="approved">אושר</SelectItem>
                    <SelectItem value="completed">בוצע</SelectItem>
                    <SelectItem value="cancelled">בוטל</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {request.whatsapp_sent_at && (
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-700">
                ✓ נשלח לווטסאפ: {format(new Date(request.whatsapp_sent_at), 'dd/MM/yyyy HH:mm', { locale: he })}
              </p>
            </div>
          )}

          {/* Trip Details */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold border-b pb-2">פרטי ההסעה</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">תאריך הסעה</p>
                <p className="font-medium">{format(new Date(request.trip_date), 'dd/MM/yyyy', { locale: he })}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">שעת איסוף</p>
                <p className="font-medium">{request.trip_time}</p>
              </div>
              {request.return_time && (
                <div>
                  <p className="text-sm text-muted-foreground">שעת חזרה</p>
                  <p className="font-medium">{request.return_time}</p>
                </div>
              )}
            </div>
            {request.ambulance_waiting_required && (
              <div className="mt-2">
                <p className="text-sm">⏳ <strong>נדרשת המתנת אמבולנס</strong></p>
              </div>
            )}
          </div>

          {/* Case/Wish/Request Details */}
          {request.case_description && (
            <div className="space-y-2">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי המקרה/משאלה/בקשה</h2>
              <p className="whitespace-pre-wrap">{request.case_description}</p>
            </div>
          )}

          {/* Patient Details */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold border-b pb-2">פרטי המטופל</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">שם מלא</p>
                <p className="font-medium">{request.patient_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">תעודת זהות</p>
                <p className="font-medium">{request.patient_id}</p>
              </div>
              {request.patient_phone && (
                <div>
                  <p className="text-sm text-muted-foreground">טלפון</p>
                  <p className="font-medium">{request.patient_phone}</p>
                </div>
              )}
              {request.patient_phone_secondary && (
                <div>
                  <p className="text-sm text-muted-foreground">טלפון נוסף</p>
                  <p className="font-medium">{request.patient_phone_secondary}</p>
                </div>
              )}
            </div>
          </div>

          {/* Locations */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold border-b pb-2">מיקומים</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">נקודת איסוף</p>
                <p className="font-medium">{request.pickup_address}</p>
                <p className="text-sm">{request.pickup_has_elevator ? '✅ יש מעלית' : '❌ אין מעלית'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">יעד</p>
                <p className="font-medium">{request.destination_address}</p>
                <p className="text-sm">{request.round_trip ? '🔄 הלוך וחזור' : '➡️ חד כיווני'}</p>
              </div>
            </div>
          </div>

          {/* Medical Needs */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold border-b pb-2">צרכים רפואיים</h2>
            <div className="space-y-1">
              {request.needs_wheelchair && <p>• כיסא גלגלים</p>}
              {request.needs_oxygen && <p>• חיבור לחמצן</p>}
              {request.needs_waiting && (
                <p>• המתנה עם המטופל
                  {request.family_name_for_waiting && ` (משפחה: ${request.family_name_for_waiting})`}
                </p>
              )}
              {!request.needs_wheelchair && !request.needs_oxygen && !request.needs_waiting && (
                <p className="text-muted-foreground">אין צרכים בסיסיים</p>
              )}
            </div>

            {/* Medical Equipment */}
            {(request.medical_equipment_adjustable_bed || request.medical_equipment_oxygen_system || 
              request.medical_equipment_monitor || request.medical_equipment_iv_kit ||
              request.medical_equipment_catheter_kit || request.medical_equipment_suction ||
              request.medical_equipment_support_pillows) && (
              <div className="mt-4 pt-3 border-t">
                <h3 className="font-semibold mb-2">ציוד רפואי נדרש:</h3>
                <div className="space-y-1 text-sm">
                  {request.medical_equipment_adjustable_bed && <p>• מיטה מתכווננת / אלונקה מרופדת</p>}
                  {request.medical_equipment_oxygen_system && <p>• מיכל חמצן ומערכת הזנה</p>}
                  {request.medical_equipment_monitor && <p>• מוניטור / סטורציה ניידת</p>}
                  {request.medical_equipment_iv_kit && <p>• ערכת עירוי ותרופות פליאטיביות</p>}
                  {request.medical_equipment_catheter_kit && <p>• שקיות שתן / קתטר נייד וציוד סניטרי</p>}
                  {request.medical_equipment_suction && <p>• ערכת יניקה (Suction)</p>}
                  {request.medical_equipment_support_pillows && <p>• כריות תמיכה (ראש, גב, רגליים)</p>}
                </div>
              </div>
            )}

            {/* Required Medications */}
            {(request.required_medications_morphine || request.required_medications_midazolam ||
              request.required_medications_ondansetron || request.required_medications_atropine ||
              request.required_medications_dexamethasone) && (
              <div className="mt-4 pt-3 border-t">
                <h3 className="font-semibold mb-2">תרופות נדרשות (בפיקוח רופא):</h3>
                <div className="space-y-1 text-sm">
                  {request.required_medications_morphine && <p>• מורפין / אוקסיקודון (כאב ונשימה)</p>}
                  {request.required_medications_midazolam && <p>• מידזולם (חרדה וסבל נשימתי)</p>}
                  {request.required_medications_ondansetron && <p>• Ondansetron / Primperan (בחילות)</p>}
                  {request.required_medications_atropine && <p>• אטרופין טיפות (הפרשות נשימתיות)</p>}
                  {request.required_medications_dexamethasone && <p>• דקסמטזון / פרדניזון (בצקת או כאב דלקתי)</p>}
                </div>
              </div>
            )}

            {/* Medical Team Notes */}
            {request.medical_team_notes && (
              <div className="mt-4 pt-3 border-t">
                <h3 className="font-semibold mb-1">צוות מלווה נדרש:</h3>
                <p className="text-sm whitespace-pre-wrap">{request.medical_team_notes}</p>
              </div>
            )}

            {/* Known Medical Risks */}
            {request.known_medical_risks && (
              <div className="mt-4 pt-3 border-t">
                <h3 className="font-semibold mb-1">סיכונים רפואיים ידועים:</h3>
                <p className="text-sm whitespace-pre-wrap text-destructive">{request.known_medical_risks}</p>
              </div>
            )}

            {/* Palliative Medical File */}
            {request.palliative_medical_file && (
              <div className="mt-4 pt-3 border-t">
                <p className="font-semibold text-primary">✓ יש להכין תיק רפואי פליאטיבי לדרך</p>
              </div>
            )}
          </div>

          {/* Contact Person */}
          <div className="space-y-2">
            <h2 className="text-lg font-semibold border-b pb-2">איש קשר בזמן האירוע</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">שם</p>
                <p className="font-medium">{request.contact_person_name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">קשר ישיר בזמן פעילות יוסי אמבולנס</p>
                <p className="font-medium">{request.contact_person_relation}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">טלפון</p>
                <p className="font-medium">{request.contact_person_phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">תעודת זהות</p>
                <p className="font-medium">{request.contact_person_id}</p>
              </div>
            </div>
          </div>

          {/* Escort */}
          {request.escort_name && (
            <div className="space-y-2">
              <h2 className="text-lg font-semibold border-b pb-2">פרטי המלווה</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">שם מלא</p>
                  <p className="font-medium">{request.escort_name}</p>
                </div>
                {request.escort_relation && (
                  <div>
                    <p className="text-sm text-muted-foreground">קרבה למטופל</p>
                    <p className="font-medium">
                      {request.escort_relation === 'spouse' && 'בן/בת זוג'}
                      {request.escort_relation === 'child' && 'בן/בת'}
                      {request.escort_relation === 'grandchild' && 'נכד/ה'}
                      {request.escort_relation === 'family' && 'בן משפחה'}
                      {request.escort_relation === 'friend' && 'חבר'}
                      {request.escort_relation === 'guardian' && 'אפוטרופוס'}
                    </p>
                  </div>
                )}
                {request.escort_id && (
                  <div>
                    <p className="text-sm text-muted-foreground">תעודת זהות</p>
                    <p className="font-medium">{request.escort_id}</p>
                  </div>
                )}
                {request.escort_phone && (
                  <div>
                    <p className="text-sm text-muted-foreground">טלפון</p>
                    <p className="font-medium">{request.escort_phone}</p>
                  </div>
                )}
                {request.escort_phone_secondary && (
                  <div>
                    <p className="text-sm text-muted-foreground">טלפון נוסף</p>
                    <p className="font-medium">{request.escort_phone_secondary}</p>
                  </div>
                )}
                {request.escort_email && (
                  <div>
                    <p className="text-sm text-muted-foreground">כתובת מייל</p>
                    <p className="font-medium">{request.escort_email}</p>
                  </div>
                )}
              </div>
              {request.escort_notes && (
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground">הערות</p>
                  <p className="text-sm whitespace-pre-wrap">{request.escort_notes}</p>
                </div>
              )}
            </div>
          )}

          {/* Service Type */}
          {request.service_type && (
            <div className="space-y-2">
              <h2 className="text-lg font-semibold border-b pb-2">סוג שירות</h2>
              <p className="font-medium">
                {request.service_type === 'palliative' && '💜 פליאטיבי'}
                {request.service_type === 'icu' && '🏥 נט"ן (טיפול נמרץ)'}
                {request.service_type === 'other' && '📋 אחר'}
              </p>
              {request.service_type === 'palliative' && request.coordinator_name && (
                <p className="text-sm">
                  רכז: {request.coordinator_name}
                  {request.coordinator_type && ` (${request.coordinator_type})`}
                </p>
              )}
            </div>
          )}

          {/* Additional Notes */}
          {request.additional_notes && (
            <div className="space-y-2">
              <h2 className="text-lg font-semibold border-b pb-2">הערות נוספות</h2>
              <p className="whitespace-pre-wrap">{request.additional_notes}</p>
            </div>
          )}

          {/* Ambulance Provider Updates */}
          {(request.ambulance_notes || request.ambulance_updated_at) && (
            <div className="space-y-2 bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border-2 border-blue-200 dark:border-blue-800">
              <h2 className="text-lg font-semibold border-b pb-2 text-blue-900 dark:text-blue-100">
                📝 עדכון מיוסי אמבולנס
              </h2>
              {request.ambulance_updated_at && (
                <p className="text-sm text-muted-foreground">
                  עודכן ב: {format(new Date(request.ambulance_updated_at), 'dd/MM/yyyy HH:mm', { locale: he })}
                  {request.ambulance_updated_by && ` על ידי ${request.ambulance_updated_by}`}
                </p>
              )}
              {request.ambulance_notes && (
                <div className="mt-2">
                  <p className="whitespace-pre-wrap">{request.ambulance_notes}</p>
                </div>
              )}
            </div>
          )}

          {/* Send Feedback Section - shown when completed */}
          {request.status === 'completed' && request.escort_email && (
            <div className="bg-accent/20 p-4 rounded-lg space-y-3 border-2 border-accent">
              <h3 className="font-semibold">📋 שליחת שאלון משוב</h3>
              <p className="text-sm text-muted-foreground">
                ההסעה הושלמה - ניתן לשלוח שאלון משוב למלווה המטופל
              </p>
              <div className="flex gap-2">
                <Button
                  variant="default"
                  size="sm"
                  disabled={isSendingFeedback}
                  onClick={async () => {
                    setIsSendingFeedback(true);
                    try {
                      const feedbackUrl = `${window.location.origin}/family-feedback`;
                      const { error } = await supabase.functions.invoke("send-feedback-link-email", {
                        body: {
                          recipientEmail: request.escort_email,
                          recipientName: request.escort_name || "משפחת " + request.patient_name,
                          feedbackType: "family",
                          feedbackUrl,
                        },
                      });
                      if (error) throw error;
                      sonnerToast.success("שאלון המשוב נשלח בהצלחה למייל");
                    } catch (err: any) {
                      console.error("Error sending feedback:", err);
                      sonnerToast.error("שגיאה בשליחת שאלון המשוב");
                    } finally {
                      setIsSendingFeedback(false);
                    }
                  }}
                >
                  <Mail className="h-4 w-4 ml-2" />
                  {isSendingFeedback ? "שולח..." : "שלח משוב במייל"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white border-green-600"
                  onClick={() => {
                    const feedbackUrl = `${window.location.origin}/family-feedback`;
                    const name = request.escort_name || "משפחת " + request.patient_name;
                    const message = `שלום ${name},\n\nמעמותת משעול החיים, אנו מודים לכם על ההשתתפות.\n\nנשמח אם תקדישו מספר דקות למילוי שאלון משוב קצר שיעזור לנו להמשיך לתמוך במשפחות:\n\n${feedbackUrl}\n\nתודה רבה,\nצוות משעול החיים`;
                    const phone = (request.escort_phone || "").replace(/\D/g, "").replace(/^0/, "972");
                    const whatsappUrl = phone
                      ? `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`
                      : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, "_blank");
                    sonnerToast.success("פתיחת WhatsApp...");
                  }}
                >
                  <MessageCircle className="h-4 w-4 ml-2" />
                  שלח בוואטסאפ
                </Button>
              </div>
            </div>
          )}

          {/* Organization Contacts */}
          <div className="bg-primary/10 p-4 rounded-lg space-y-2">
            <h3 className="font-semibold">פרטי קשר בעמותה</h3>
            <p className="text-sm">בן הראל: {request.org_contact_phone}</p>
            <p className="text-sm">משעול החיים: {request.responsible_phone}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}