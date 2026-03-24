import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  ArrowRight,
  Search,
  Star,
  Mail,
  MessageCircle,
  Eye,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";

const STATUS_OPTIONS = [
  { value: "all", label: "הכל" },
  { value: "submitted", label: "הוגשה" },
  { value: "in_review", label: "בבדיקה" },
  { value: "approved", label: "אושרה" },
  { value: "in_progress", label: "בביצוע" },
  { value: "completed", label: "הושלמה" },
  { value: "cancelled", label: "בוטלה" },
];

const STATUS_COLORS: Record<string, string> = {
  submitted: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_review: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  in_progress: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const STATUS_LABELS: Record<string, string> = {
  submitted: "הוגשה",
  in_review: "בבדיקה",
  approved: "אושרה",
  in_progress: "בביצוע",
  completed: "הושלמה",
  cancelled: "בוטלה",
};

const WISH_TYPE_LABELS: Record<string, string> = {
  family_gathering: "מפגש משפחתי",
  trip: "טיול / ביקור",
  meeting_person: "פגישה עם אדם מיוחד",
  experience: "חוויה מיוחדת",
  gift: "מתנה / מזכרת",
  event: "אירוע משפחתי",
  other: "אחר",
};

const PRIORITY_LABELS: Record<string, string> = {
  urgent: "דחוף",
  high: "גבוה",
  normal: "רגיל",
};

interface WishApplication {
  id: string;
  patient_name: string;
  patient_id_number: string;
  patient_phone: string | null;
  patient_email: string | null;
  patient_age: number | null;
  patient_city: string | null;
  medical_condition: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  emergency_contact_relation: string | null;
  wish_type: string | null;
  wish_description: string | null;
  wish_priority: string | null;
  status: string;
  staff_notes: string | null;
  submitter_name: string | null;
  submitted_at: string | null;
  created_at: string;
  updated_at: string;
}

export default function WishesManagement() {
  const navigate = useNavigate();
  const [wishes, setWishes] = useState<WishApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedWish, setSelectedWish] = useState<WishApplication | null>(null);
  const [sendingFeedback, setSendingFeedback] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!loading) fetchWishes();
  }, [statusFilter]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      toast.error("נדרש אימות");
      navigate("/staff/login");
      return;
    }
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .in("role", ["admin", "staff"])
      .maybeSingle();

    if (!roleData) {
      toast.error("אין הרשאה");
      navigate("/staff/login");
      return;
    }
    setLoading(false);
    fetchWishes();
  };

  const fetchWishes = async () => {
    let query = supabase
      .from("wish_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (statusFilter !== "all") {
      query = query.eq("status", statusFilter);
    }

    const { data, error } = await query;
    if (error) {
      console.error("Error fetching wishes:", error);
      toast.error("שגיאה בטעינת משאלות");
    } else {
      setWishes(data || []);
    }
  };

  const updateStatus = async (wishId: string, newStatus: string) => {
    setUpdatingStatus(wishId);
    const { error } = await supabase
      .from("wish_applications")
      .update({ status: newStatus })
      .eq("id", wishId);

    if (error) {
      toast.error("שגיאה בעדכון סטטוס");
    } else {
      toast.success("הסטטוס עודכן");
      fetchWishes();
      if (selectedWish?.id === wishId) {
        setSelectedWish({ ...selectedWish, status: newStatus });
      }
    }
    setUpdatingStatus(null);
  };

  const sendFeedbackEmail = async (wish: WishApplication) => {
    const email = wish.patient_email;
    if (!email) {
      toast.error("לא קיים אימייל למטופל או למלווה");
      return;
    }
    setSendingFeedback(true);
    try {
      const feedbackUrl = `${window.location.origin}/family-feedback`;
      const name = wish.emergency_contact_name || wish.patient_name;
      const { error } = await supabase.functions.invoke("send-feedback-link-email", {
        body: {
          recipientEmail: email,
          recipientName: name,
          feedbackType: "family",
          feedbackUrl,
        },
      });
      if (error) throw error;
      toast.success("שאלון המשוב נשלח בהצלחה");
    } catch (err: any) {
      console.error("Error sending feedback:", err);
      toast.error("שגיאה בשליחת משוב");
    } finally {
      setSendingFeedback(false);
    }
  };

  const sendFeedbackWhatsApp = (wish: WishApplication) => {
    const feedbackUrl = `${window.location.origin}/family-feedback`;
    const name = wish.emergency_contact_name || wish.patient_name;
    const message = `שלום ${name},\n\nמעמותת משעול החיים, אנו מודים לכם.\n\nנשמח אם תקדישו מספר דקות למילוי שאלון משוב קצר:\n\n${feedbackUrl}\n\nתודה רבה,\nצוות משעול החיים`;
    const phone = (wish.emergency_contact_phone || wish.patient_phone || "")
      .replace(/\D/g, "")
      .replace(/^0/, "972");
    const whatsappUrl = phone
      ? `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    toast.success("פתיחת WhatsApp...");
  };

  const filtered = wishes.filter((w) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return (
      w.patient_name.toLowerCase().includes(s) ||
      w.patient_id_number.includes(s) ||
      (w.wish_description || "").toLowerCase().includes(s) ||
      (w.emergency_contact_name || "").toLowerCase().includes(s)
    );
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <div className="container mx-auto py-6 px-4 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/staff/portal")}>
              <ArrowRight className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">ניהול משאלות</h1>
              <p className="text-sm text-muted-foreground">
                {filtered.length} משאלות
              </p>
            </div>
          </div>
          <Button onClick={() => navigate("/staff/wish-submission")}>
            <Star className="h-4 w-4 ml-2" />
            משאלה חדשה
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-4 pb-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="חיפוש לפי שם, ת.ז., תיאור..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">שם מטופל</TableHead>
                  <TableHead className="text-right">סוג משאלה</TableHead>
                  <TableHead className="text-right">עדיפות</TableHead>
                  <TableHead className="text-right">סטטוס</TableHead>
                  <TableHead className="text-right">תאריך הגשה</TableHead>
                  <TableHead className="text-right">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      לא נמצאו משאלות
                    </TableCell>
                  </TableRow>
                ) : (
                  filtered.map((wish) => (
                    <TableRow key={wish.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="font-medium">{wish.patient_name}</TableCell>
                      <TableCell>
                        {wish.wish_type ? WISH_TYPE_LABELS[wish.wish_type] || wish.wish_type : "-"}
                      </TableCell>
                      <TableCell>
                        {wish.wish_priority ? (
                          <Badge variant={wish.wish_priority === "urgent" ? "destructive" : "secondary"}>
                            {PRIORITY_LABELS[wish.wish_priority] || wish.wish_priority}
                          </Badge>
                        ) : "-"}
                      </TableCell>
                      <TableCell>
                        <Badge className={STATUS_COLORS[wish.status] || "bg-muted"}>
                          {STATUS_LABELS[wish.status] || wish.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {wish.submitted_at
                          ? format(new Date(wish.submitted_at), "dd/MM/yyyy", { locale: he })
                          : format(new Date(wish.created_at), "dd/MM/yyyy", { locale: he })}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedWish(wish)}
                            title="צפייה בפרטים"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {wish.status === "completed" && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => sendFeedbackEmail(wish)}
                                disabled={!wish.patient_email || sendingFeedback}
                                title={wish.patient_email ? "שלח משוב במייל" : "חסר אימייל"}
                              >
                                <Mail className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => sendFeedbackWhatsApp(wish)}
                                disabled={!wish.emergency_contact_phone && !wish.patient_phone}
                                title="שלח משוב בוואטסאפ"
                              >
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>

        {/* Details Dialog */}
        <Dialog open={!!selectedWish} onOpenChange={(open) => !open && setSelectedWish(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
            {selectedWish && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl">
                    משאלה - {selectedWish.patient_name}
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-4 mt-4">
                  {/* Status Update */}
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Label className="whitespace-nowrap">עדכון סטטוס:</Label>
                    <Select
                      value={selectedWish.status}
                      onValueChange={(val) => updateStatus(selectedWish.id, val)}
                      disabled={updatingStatus === selectedWish.id}
                    >
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_OPTIONS.filter((o) => o.value !== "all").map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Patient Info */}
                  <div className="space-y-2">
                    <h3 className="font-semibold border-b pb-1">פרטי מטופל</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">שם: </span>
                        <span className="font-medium">{selectedWish.patient_name}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">ת.ז.: </span>
                        <span className="font-medium">{selectedWish.patient_id_number}</span>
                      </div>
                      {selectedWish.patient_age && (
                        <div>
                          <span className="text-muted-foreground">גיל: </span>
                          <span className="font-medium">{selectedWish.patient_age}</span>
                        </div>
                      )}
                      {selectedWish.patient_city && (
                        <div>
                          <span className="text-muted-foreground">עיר: </span>
                          <span className="font-medium">{selectedWish.patient_city}</span>
                        </div>
                      )}
                      {selectedWish.patient_phone && (
                        <div>
                          <span className="text-muted-foreground">טלפון: </span>
                          <span className="font-medium">{selectedWish.patient_phone}</span>
                        </div>
                      )}
                      {selectedWish.patient_email && (
                        <div>
                          <span className="text-muted-foreground">אימייל: </span>
                          <span className="font-medium">{selectedWish.patient_email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Emergency Contact */}
                  {selectedWish.emergency_contact_name && (
                    <div className="space-y-2">
                      <h3 className="font-semibold border-b pb-1">איש קשר חירום</h3>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">שם: </span>
                          <span className="font-medium">{selectedWish.emergency_contact_name}</span>
                        </div>
                        {selectedWish.emergency_contact_phone && (
                          <div>
                            <span className="text-muted-foreground">טלפון: </span>
                            <span className="font-medium">{selectedWish.emergency_contact_phone}</span>
                          </div>
                        )}
                        {selectedWish.emergency_contact_relation && (
                          <div>
                            <span className="text-muted-foreground">קרבה: </span>
                            <span className="font-medium">{selectedWish.emergency_contact_relation}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Wish Details */}
                  <div className="space-y-2">
                    <h3 className="font-semibold border-b pb-1">פרטי המשאלה</h3>
                    <div className="text-sm space-y-2">
                      {selectedWish.wish_type && (
                        <div>
                          <span className="text-muted-foreground">סוג: </span>
                          <span className="font-medium">
                            {WISH_TYPE_LABELS[selectedWish.wish_type] || selectedWish.wish_type}
                          </span>
                        </div>
                      )}
                      {selectedWish.wish_description && (
                        <div>
                          <span className="text-muted-foreground">תיאור: </span>
                          <p className="font-medium whitespace-pre-wrap mt-1">
                            {selectedWish.wish_description}
                          </p>
                        </div>
                      )}
                      {selectedWish.medical_condition && (
                        <div>
                          <span className="text-muted-foreground">מצב רפואי: </span>
                          <span className="font-medium">{selectedWish.medical_condition}</span>
                        </div>
                      )}
                      {selectedWish.staff_notes && (
                        <div>
                          <span className="text-muted-foreground">הערות צוות: </span>
                          <p className="font-medium whitespace-pre-wrap mt-1">
                            {selectedWish.staff_notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Feedback Actions - shown when completed */}
                  {selectedWish.status === "completed" && (
                    <div className="p-4 bg-accent/20 rounded-lg border border-accent space-y-3">
                      <h3 className="font-semibold">📋 שליחת שאלון משוב</h3>
                      <p className="text-sm text-muted-foreground">
                        המשאלה הושלמה - ניתן לשלוח שאלון משוב
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          disabled={!selectedWish.patient_email || sendingFeedback}
                          onClick={() => sendFeedbackEmail(selectedWish)}
                        >
                          <Mail className="h-4 w-4 ml-2" />
                          {sendingFeedback ? "שולח..." : "שלח במייל"}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-green-600 hover:bg-green-700 text-white border-green-600"
                          disabled={!selectedWish.emergency_contact_phone && !selectedWish.patient_phone}
                          onClick={() => sendFeedbackWhatsApp(selectedWish)}
                        >
                          <MessageCircle className="h-4 w-4 ml-2" />
                          שלח בוואטסאפ
                        </Button>
                      </div>
                      {!selectedWish.patient_email && (
                        <p className="text-xs text-destructive">
                          חסר אימייל - לא ניתן לשלוח מייל
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
