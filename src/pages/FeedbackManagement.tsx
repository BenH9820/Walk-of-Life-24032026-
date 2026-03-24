import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowRight, Star, CheckCircle, Clock, Send } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FeedbackSurvey {
  id: string;
  status: string;
  access_token: string;
  sent_at: string | null;
  completed_at: string | null;
  overall_satisfaction: number | null;
  service_quality: number | null;
  response_time: number | null;
  staff_professionalism: number | null;
  needs_match: number | null;
  would_recommend: boolean | null;
  what_went_well: string | null;
  what_could_improve: string | null;
  additional_comments: string | null;
  contact_name: string | null;
  contact_phone: string | null;
  contact_email: string | null;
  events: {
    event_type: string;
    requested_date: string;
  };
  patients: {
    full_name: string;
  };
}

const FeedbackManagement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [surveys, setSurveys] = useState<FeedbackSurvey[]>([]);
  const [selectedSurvey, setSelectedSurvey] = useState<FeedbackSurvey | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/staff-login");
      return;
    }
    fetchSurveys();
  };

  const fetchSurveys = async () => {
    try {
      const { data, error } = await supabase
        .from("family_feedback_surveys")
        .select(`
          *,
          events (event_type, requested_date),
          patients (full_name)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSurveys(data || []);
    } catch (error: any) {
      console.error("Error fetching surveys:", error);
      toast.error("שגיאה בטעינת שאלוני המשוב");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: { variant: "secondary" as const, text: "ממתין" },
      sent: { variant: "default" as const, text: "נשלח" },
      completed: { variant: "outline" as const, text: "הושלם" },
    };
    const config = variants[status as keyof typeof variants] || variants.pending;
    return <Badge variant={config.variant}>{config.text}</Badge>;
  };

  const copySurveyLink = (token: string) => {
    const link = `${window.location.origin}/family-feedback?token=${token}`;
    navigator.clipboard.writeText(link);
    toast.success("הקישור הועתק ללוח");
  };

  const StarDisplay = ({ value }: { value: number | null }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            value && star <= value ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>טוען...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-8" dir="rtl">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/staff-dashboard")}>
              <ArrowRight className="ml-2" />
              חזרה
            </Button>
            <h1 className="text-3xl font-bold">ניהול שאלוני משוב</h1>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>שאלוני משוב משפחות</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>מטופל</TableHead>
                  <TableHead>סוג אירוע</TableHead>
                  <TableHead>תאריך</TableHead>
                  <TableHead>סטטוס</TableHead>
                  <TableHead>דירוג כללי</TableHead>
                  <TableHead>פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {surveys.map((survey) => (
                  <TableRow key={survey.id}>
                    <TableCell>{survey.patients.full_name}</TableCell>
                    <TableCell>
                      {survey.events.event_type === "visit" && "ביקור"}
                      {survey.events.event_type === "event" && "אירוע"}
                      {survey.events.event_type === "outing" && "טיול"}
                      {survey.events.event_type === "other" && "אחר"}
                    </TableCell>
                    <TableCell>
                      {new Date(survey.events.requested_date).toLocaleDateString("he-IL")}
                    </TableCell>
                    <TableCell>{getStatusBadge(survey.status)}</TableCell>
                    <TableCell>
                      {survey.overall_satisfaction ? (
                        <StarDisplay value={survey.overall_satisfaction} />
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {survey.status === "completed" ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedSurvey(survey);
                              setDialogOpen(true);
                            }}
                          >
                            <CheckCircle className="ml-2 w-4 h-4" />
                            צפה בתוצאות
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copySurveyLink(survey.access_token)}
                          >
                            <Send className="ml-2 w-4 h-4" />
                            העתק קישור
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Results Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle>תוצאות שאלון משוב</DialogTitle>
              <DialogDescription>
                מטופל: {selectedSurvey?.patients.full_name}
              </DialogDescription>
            </DialogHeader>

            {selectedSurvey && (
              <div className="space-y-6">
                {/* Ratings */}
                <div className="space-y-4">
                  <h3 className="font-semibold">דירוגים</h3>
                  <div className="grid gap-3">
                    <div className="flex justify-between items-center">
                      <span>שביעות רצון כללית:</span>
                      <StarDisplay value={selectedSurvey.overall_satisfaction} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span>איכות השירות:</span>
                      <StarDisplay value={selectedSurvey.service_quality} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span>זמן תגובה:</span>
                      <StarDisplay value={selectedSurvey.response_time} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span>מקצועיות הצוות:</span>
                      <StarDisplay value={selectedSurvey.staff_professionalism} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span>התאמה לצרכים:</span>
                      <StarDisplay value={selectedSurvey.needs_match} />
                    </div>
                  </div>
                </div>

                {/* Would Recommend */}
                <div>
                  <h3 className="font-semibold mb-2">האם ממליץ לאחרים?</h3>
                  <Badge variant={selectedSurvey.would_recommend ? "default" : "destructive"}>
                    {selectedSurvey.would_recommend ? "כן" : "לא"}
                  </Badge>
                </div>

                {/* Text Responses */}
                {selectedSurvey.what_went_well && (
                  <div>
                    <h3 className="font-semibold mb-2">מה היה טוב במיוחד?</h3>
                    <p className="text-sm bg-muted p-3 rounded">{selectedSurvey.what_went_well}</p>
                  </div>
                )}

                {selectedSurvey.what_could_improve && (
                  <div>
                    <h3 className="font-semibold mb-2">מה ניתן לשפר?</h3>
                    <p className="text-sm bg-muted p-3 rounded">{selectedSurvey.what_could_improve}</p>
                  </div>
                )}

                {selectedSurvey.additional_comments && (
                  <div>
                    <h3 className="font-semibold mb-2">הערות נוספות</h3>
                    <p className="text-sm bg-muted p-3 rounded">{selectedSurvey.additional_comments}</p>
                  </div>
                )}

                {/* Contact Info */}
                {(selectedSurvey.contact_name || selectedSurvey.contact_phone || selectedSurvey.contact_email) && (
                  <div>
                    <h3 className="font-semibold mb-2">פרטי קשר</h3>
                    <div className="text-sm space-y-1">
                      {selectedSurvey.contact_name && <p>שם: {selectedSurvey.contact_name}</p>}
                      {selectedSurvey.contact_phone && <p>טלפון: {selectedSurvey.contact_phone}</p>}
                      {selectedSurvey.contact_email && <p>אימייל: {selectedSurvey.contact_email}</p>}
                    </div>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default FeedbackManagement;
