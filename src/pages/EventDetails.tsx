import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import { ArrowRight, Plus, Trash2, Send, MessageCircle, Mail } from "lucide-react";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<any>(null);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [assignedVolunteers, setAssignedVolunteers] = useState<any[]>([]);
  const [availableVolunteers, setAvailableVolunteers] = useState<any[]>([]);
  const [isVolunteerDialogOpen, setIsVolunteerDialogOpen] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<string>("");
  const [sendingSurvey, setSendingSurvey] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [existingSurvey, setExistingSurvey] = useState<any>(null);

  useEffect(() => {
    checkAuth();
    if (id) {
      fetchEventDetails();
    }
  }, [id]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/staff-login");
    }
  };

  const fetchEventDetails = async () => {
    setLoading(true);
    try {
      // Fetch event with patient details
      const { data: eventData, error: eventError } = await supabase
        .from("events")
        .select(`
          *,
          patients (*)
        `)
        .eq("id", id)
        .single();

      if (eventError) throw eventError;
      setEvent(eventData);

      // Check if survey already exists
      const { data: surveyData } = await supabase
        .from("family_feedback_surveys")
        .select("*")
        .eq("event_id", id)
        .maybeSingle();
      
      setExistingSurvey(surveyData);

      // Fetch assigned volunteers
      const { data: assignedData, error: assignedError } = await supabase
        .from("event_volunteers")
        .select(`
          *,
          volunteer_specialists (*)
        `)
        .eq("event_id", id);

      if (assignedError) throw assignedError;
      setAssignedVolunteers(assignedData || []);

      // Fetch available volunteers for this region
      if (eventData) {
        const { data: volunteersData, error: volunteersError } = await supabase
          .from("volunteer_specialists")
          .select("*")
          .eq("region", eventData.region)
          .eq("is_active", true);

        if (volunteersError) throw volunteersError;
        
        // Filter out already assigned volunteers
        const assignedIds = assignedData?.map((av) => av.volunteer_id) || [];
        const available = volunteersData?.filter(
          (v) => !assignedIds.includes(v.id)
        ) || [];
        
        setAvailableVolunteers(available);
      }
    } catch (error) {
      console.error("Error fetching event details:", error);
      toast.error("שגיאה בטעינת פרטי האירוע");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const { error } = await supabase
        .from("events")
        .update({ status: newStatus as any })
        .eq("id", id);

      if (error) throw error;
      
      toast.success("הסטטוס עודכן בהצלחה");
      setEvent({ ...event, status: newStatus });
    } catch (error: any) {
      console.error("Error updating status:", error);
      toast.error(error.message || "שגיאה בעדכון סטטוס");
    }
  };

  const handleAssignVolunteer = async () => {
    if (!selectedVolunteer) {
      toast.error("יש לבחור מתנדב");
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase.from("event_volunteers").insert({
        event_id: id,
        volunteer_id: selectedVolunteer,
        assigned_by: user?.id,
      });

      if (error) throw error;

      toast.success("המתנדב שובץ בהצלחה");
      setIsVolunteerDialogOpen(false);
      setSelectedVolunteer("");
      fetchEventDetails();
    } catch (error: any) {
      console.error("Error assigning volunteer:", error);
      toast.error(error.message || "שגיאה בשיבוץ מתנדב");
    }
  };

  const handleRemoveVolunteer = async (assignmentId: string) => {
    if (!confirm("האם אתה בטוח שברצונך להסיר את המתנדב?")) return;

    try {
      const { error } = await supabase
        .from("event_volunteers")
        .delete()
        .eq("id", assignmentId);

      if (error) throw error;

      toast.success("המתנדב הוסר בהצלחה");
      fetchEventDetails();
    } catch (error: any) {
      console.error("Error removing volunteer:", error);
      toast.error(error.message || "שגיאה בהסרת מתנדב");
    }
  };

  const handleUpdateFeedback = async (field: string, value: string) => {
    try {
      const { error } = await supabase
        .from("events")
        .update({ [field]: value })
        .eq("id", id);

      if (error) throw error;

      toast.success("הפידבק עודכן בהצלחה");
      setEvent({ ...event, [field]: value });
    } catch (error: any) {
      console.error("Error updating feedback:", error);
      toast.error(error.message || "שגיאה בעדכון פידבק");
    }
  };

  const handleSendFeedbackSurvey = async () => {
    if (!event || !event.patients) {
      toast.error("חסרים פרטי מטופל");
      return;
    }

    // Check for family contact details
    const contactPhone = event.patients.emergency_contact_phone;
    const contactName = event.patients.emergency_contact_name || "משפחת " + event.patients.full_name;
    
    if (!contactPhone) {
      toast.error("לא קיים מספר טלפון לאיש קשר במשפחה. אנא הוסף פרטי קשר במערכת המטופלים");
      return;
    }

    setSendingSurvey(true);
    try {
      let surveyId = existingSurvey?.id;

      // Create survey if doesn't exist
      if (!surveyId) {
        const { data: newSurvey, error: createError } = await supabase
          .from("family_feedback_surveys")
          .insert({
            event_id: event.id,
            patient_id: event.patient_id,
            status: "pending",
          })
          .select()
          .single();

        if (createError) throw createError;
        surveyId = newSurvey.id;
        setExistingSurvey(newSurvey);
      }

      // Generate survey link
      const survey = existingSurvey || await supabase
        .from("family_feedback_surveys")
        .select("access_token")
        .eq("id", surveyId)
        .single();

      const surveyLink = `${window.location.origin}/family-feedback?token=${survey.data?.access_token}`;

      // Prepare WhatsApp message for family
      const message = `שלום ${contactName},

אנו מעמותת "אולי היום" שליוותה את ${event.patients.full_name}.

המשוב שלכם חשוב לנו מאוד ויעזור לנו לשפר את השירות למשפחות נוספות.
אנא הקדישו מספר דקות למילוי שאלון קצר:

${surveyLink}

תודה רבה על השיתוף,
צוות "אולי היום"`;

      const whatsappUrl = `https://wa.me/972${contactPhone.replace(/^0/, "")}?text=${encodeURIComponent(message)}`;

      // Update survey status
      await supabase
        .from("family_feedback_surveys")
        .update({ status: "sent", sent_at: new Date().toISOString() })
        .eq("id", surveyId);

      // Open WhatsApp
      window.open(whatsappUrl, "_blank");
      toast.success("פתיחת WhatsApp עם קישור לשאלון למשפחה");
    } catch (error: any) {
      console.error("Error sending survey:", error);
      toast.error("שגיאה בשליחת שאלון");
    } finally {
      setSendingSurvey(false);
    }
  };

  const handleSendFeedbackEmail = async () => {
    if (!event || !event.patients) {
      toast.error("חסרים פרטי מטופל");
      return;
    }

    // Check for family contact email
    const familyEmail = event.patients.emergency_contact_email;
    const contactName = event.patients.emergency_contact_name || "משפחת " + event.patients.full_name;
    
    if (!familyEmail) {
      toast.error("לא קיים אימייל לאיש קשר במשפחה. אנא הוסף אימייל במערכת המטופלים");
      return;
    }

    setSendingEmail(true);
    try {
      let surveyId = existingSurvey?.id;

      // Create survey if doesn't exist
      if (!surveyId) {
        const { data: newSurvey, error: createError } = await supabase
          .from("family_feedback_surveys")
          .insert({
            event_id: event.id,
            patient_id: event.patient_id,
            status: "pending",
          })
          .select()
          .single();

        if (createError) throw createError;
        surveyId = newSurvey.id;
        setExistingSurvey(newSurvey);
      }

      // Send email via edge function
      const { error: emailError } = await supabase.functions.invoke(
        "send-feedback-survey-email",
        {
          body: {
            surveyId,
            recipientEmail: familyEmail,
            recipientName: contactName,
          },
        }
      );

      if (emailError) throw emailError;

      toast.success("שאלון נשלח בהצלחה למשפחה במייל!");
      
      // Refresh survey data
      const { data: updatedSurvey } = await supabase
        .from("family_feedback_surveys")
        .select("*")
        .eq("id", surveyId)
        .single();
      
      setExistingSurvey(updatedSurvey);
    } catch (error: any) {
      console.error("Error sending email survey:", error);
      toast.error("שגיאה בשליחת המייל");
    } finally {
      setSendingEmail(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; text: string }> = {
      waiting_assignment: { variant: "secondary", text: "ממתין לשיבוץ" },
      assigned: { variant: "default", text: "שובץ" },
      awaiting_family_approval: { variant: "outline", text: "באישור משפחה" },
      approved: { variant: "default", text: "אושר" },
      completed: { variant: "default", text: "הושלם" },
      cancelled: { variant: "destructive", text: "בוטל" },
    };

    const statusInfo = variants[status] || { variant: "secondary", text: status };
    return <Badge variant={statusInfo.variant as any}>{statusInfo.text}</Badge>;
  };

  const getEventTypeText = (type: string) => {
    const types: Record<string, string> = {
      last_wish: "משאלה אחרונה",
      welfare_activity: "פעילות רווחה",
      visit: "ביקור",
      emotional_therapy: "טיפול רגשי",
      paramedical_therapy: "טיפול פארה-רפואי",
      other: "אחר",
    };
    return types[type] || type;
  };

  const getSpecialtyText = (specialty: string) => {
    const specialties: Record<string, string> = {
      social_worker: "עו\"ס",
      psychologist: "פסיכולוג",
      manicurist: "מניקוריסטית",
      hairdresser: "ספר",
      musician: "מוסיקאי",
      driver: "נהג",
      doctor: "רופא",
      lawyer: "עו\"ד",
      therapist: "מטפל",
      other: "אחר",
    };
    return specialties[specialty] || specialty;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">טוען פרטי אירוע...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-8" dir="rtl">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">לא נמצא אירוע</p>
          <Button onClick={() => navigate("/events-management")} className="mt-4">
            חזרה לדף הראשי
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <Button
        variant="ghost"
        onClick={() => navigate("/events-management")}
        className="mb-6"
      >
        <ArrowRight className="ml-2 h-4 w-4" />
        חזרה לרשימת אירועים
      </Button>

      <div className="space-y-6">
        {/* Event Header */}
        <Card className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">פרטי אירוע</h1>
              <div className="flex items-center gap-2">
                {getStatusBadge(event.status)}
                <span className="text-sm text-muted-foreground">
                  נוצר ב-{new Date(event.created_at).toLocaleDateString("he-IL")}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>שנה סטטוס</Label>
              <Select value={event.status} onValueChange={handleStatusChange}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="waiting_assignment">ממתין לשיבוץ</SelectItem>
                  <SelectItem value="assigned">שובץ</SelectItem>
                  <SelectItem value="awaiting_family_approval">באישור משפחה</SelectItem>
                  <SelectItem value="approved">אושר</SelectItem>
                  <SelectItem value="completed">הושלם</SelectItem>
                  <SelectItem value="cancelled">בוטל</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">פרטי האירוע</h3>
              <div className="space-y-2">
                <div>
                  <span className="font-medium">סוג אירוע:</span>{" "}
                  {getEventTypeText(event.event_type)}
                </div>
                <div>
                  <span className="font-medium">תאריך:</span>{" "}
                  {new Date(event.requested_date).toLocaleDateString("he-IL")}
                </div>
                <div>
                  <span className="font-medium">שעה:</span> {event.requested_time}
                </div>
                {event.duration_hours && (
                  <div>
                    <span className="font-medium">משך:</span> {event.duration_hours} שעות
                  </div>
                )}
                <div>
                  <span className="font-medium">מיקום:</span> {event.address}, {event.city}
                </div>
                <div>
                  <span className="font-medium">אזור:</span> {event.region}
                </div>
                {event.requires_medical_transport && (
                  <div>
                    <Badge variant="outline">דרוש הובלה רפואית</Badge>
                    {event.transport_notes && (
                      <p className="text-sm mt-1">{event.transport_notes}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">פרטי המטופל</h3>
              <div className="space-y-2">
                <div>
                  <span className="font-medium">שם:</span> {event.patients?.full_name}
                </div>
                <div>
                  <span className="font-medium">ת.ז.:</span> {event.patients?.id_number}
                </div>
                {event.patients?.age && (
                  <div>
                    <span className="font-medium">גיל:</span> {event.patients.age}
                  </div>
                )}
                {event.patients?.phone && (
                  <div>
                    <span className="font-medium">טלפון:</span> {event.patients.phone}
                  </div>
                )}
                {event.patients?.medical_condition && (
                  <div>
                    <span className="font-medium">מצב רפואי:</span>{" "}
                    {event.patients.medical_condition}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">תיאור האירוע</h3>
            <p className="text-muted-foreground">{event.event_description}</p>
          </div>
        </Card>

        {/* Assigned Volunteers */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">מתנדבים משובצים</h2>
            <Dialog open={isVolunteerDialogOpen} onOpenChange={setIsVolunteerDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  שבץ מתנדב
                </Button>
              </DialogTrigger>
              <DialogContent dir="rtl">
                <DialogHeader>
                  <DialogTitle>שיבוץ מתנדב לאירוע</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>בחר מתנדב זמין באזור</Label>
                    <Select value={selectedVolunteer} onValueChange={setSelectedVolunteer}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר מתנדב" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableVolunteers.map((volunteer) => (
                          <SelectItem key={volunteer.id} value={volunteer.id}>
                            {volunteer.full_name} - {getSpecialtyText(volunteer.specialty)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleAssignVolunteer} className="w-full">
                    שבץ מתנדב
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {assignedVolunteers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              לא שובצו מתנדבים לאירוע זה
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>שם</TableHead>
                  <TableHead>תחום</TableHead>
                  <TableHead>טלפון</TableHead>
                  <TableHead>תאריך שיבוץ</TableHead>
                  <TableHead className="text-left">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignedVolunteers.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell className="font-medium">
                      {assignment.volunteer_specialists?.full_name}
                    </TableCell>
                    <TableCell>
                      {getSpecialtyText(assignment.volunteer_specialists?.specialty)}
                    </TableCell>
                    <TableCell>{assignment.volunteer_specialists?.phone}</TableCell>
                    <TableCell>
                      {new Date(assignment.assigned_at).toLocaleDateString("he-IL")}
                    </TableCell>
                    <TableCell className="text-left">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveVolunteer(assignment.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        {/* Feedback Section */}
        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold">פידבק ומעקב</h2>
            <div className="flex gap-2">
              <Button
                onClick={handleSendFeedbackEmail}
                disabled={sendingEmail || !event.patients?.emergency_contact_email}
                variant="outline"
                title={!event.patients?.emergency_contact_email ? "חסר אימייל לאיש קשר במשפחה" : ""}
              >
                <Mail className="ml-2 h-4 w-4" />
                {sendingEmail ? "שולח..." : "שלח למשפחה במייל"}
              </Button>
              <Button
                onClick={handleSendFeedbackSurvey}
                disabled={sendingSurvey || !event.patients?.emergency_contact_phone}
                variant={existingSurvey ? "outline" : "default"}
                title={!event.patients?.emergency_contact_phone ? "חסר טלפון לאיש קשר במשפחה" : ""}
              >
                <MessageCircle className="ml-2 h-4 w-4" />
                {sendingSurvey ? "שולח..." : "שלח למשפחה ב-WhatsApp"}
              </Button>
            </div>
          </div>
          {existingSurvey && (
            <div className="mb-4">
              <Badge variant={existingSurvey.status === "completed" ? "default" : "secondary"}>
                {existingSurvey.status === "completed" && "שאלון הושלם"}
                {existingSurvey.status === "sent" && "שאלון נשלח - ממתין למילוי"}
                {existingSurvey.status === "pending" && "שאלון נוצר"}
              </Badge>
              {existingSurvey.status === "completed" && (
                <Button
                  variant="link"
                  onClick={() => navigate("/staff/feedback")}
                  className="mr-2"
                >
                  צפה בתוצאות מפורטות
                </Button>
              )}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <Label htmlFor="family_feedback">פידבק חופשי מהמשפחה</Label>
              <Textarea
                id="family_feedback"
                value={event.family_feedback || ""}
                onChange={(e) => handleUpdateFeedback("family_feedback", e.target.value)}
                rows={4}
                placeholder="הזן פידבק מהמשפחה..."
              />
            </div>
            <div>
              <Label htmlFor="volunteer_feedback">פידבק מהמתנדב</Label>
              <Textarea
                id="volunteer_feedback"
                value={event.volunteer_feedback || ""}
                onChange={(e) => handleUpdateFeedback("volunteer_feedback", e.target.value)}
                rows={4}
                placeholder="הזן פידבק מהמתנדב..."
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
