import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowRight, Eye, Star, Building2, Calendar, User, Mail, Phone } from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import { AdminNavigation } from "@/components/AdminNavigation";

interface InstitutionalFeedback {
  id: string;
  created_at: string;
  institution_type: string;
  institution_name: string | null;
  respondent_name: string | null;
  respondent_contact: string | null;
  clarity_rating: number | null;
  responsiveness_rating: number | null;
  conduct_rating: number | null;
  continuity_rating: number | null;
  patient_contribution: string | null;
  volunteer_integration: string | null;
  institutional_value: string | null;
  improvement: string | null;
  additional_notes: string | null;
  consent_type: string | null;
  language: string | null;
  status: string | null;
}

const institutionTypeLabels: Record<string, string> = {
  hospital: 'בית חולים / מרכז רפואי',
  hospice: 'הוספיס / יחידה פליאטיבית',
  community: 'שירותי בריאות קהילתיים',
  social: 'שירותים חברתיים / עמותה',
  other: 'אחר',
};

const consentLabels: Record<string, string> = {
  internal: 'שימוש פנימי בלבד',
  quote: 'ציטוטים אנונימיים מאושרים',
  private: 'ללא שימוש',
};

const AdminInstitutionalFeedback = () => {
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState<InstitutionalFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState<InstitutionalFeedback | null>(null);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const { data, error } = await supabase
        .from("institutional_feedback")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setFeedbacks(data || []);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ rating }: { rating: number | null }) => {
    if (!rating) return <span className="text-muted-foreground text-sm">לא דורג</span>;
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
          />
        ))}
      </div>
    );
  };

  const getAverageRating = (feedback: InstitutionalFeedback) => {
    const ratings = [
      feedback.clarity_rating,
      feedback.responsiveness_rating,
      feedback.conduct_rating,
      feedback.continuity_rating,
    ].filter((r) => r !== null) as number[];
    
    if (ratings.length === 0) return null;
    return (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-background to-primary/5" dir="rtl">
      <AdminNavigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate("/admin")}>
            <ArrowRight className="w-4 h-4 ml-2" />
            חזרה לניהול
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              משובים מוסדיים
              <Badge variant="secondary">{feedbacks.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">טוען...</div>
            ) : feedbacks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">אין משובים עדיין</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">תאריך</TableHead>
                    <TableHead className="text-right">סוג מוסד</TableHead>
                    <TableHead className="text-right">שם המוסד</TableHead>
                    <TableHead className="text-right">שם הממלא</TableHead>
                    <TableHead className="text-right">דירוג ממוצע</TableHead>
                    <TableHead className="text-right">הסכמה</TableHead>
                    <TableHead className="text-right">פעולות</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbacks.map((feedback) => (
                    <TableRow key={feedback.id}>
                      <TableCell>
                        {format(new Date(feedback.created_at), "dd/MM/yyyy HH:mm", { locale: he })}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {institutionTypeLabels[feedback.institution_type] || feedback.institution_type}
                        </Badge>
                      </TableCell>
                      <TableCell>{feedback.institution_name || "-"}</TableCell>
                      <TableCell>{feedback.respondent_name || "-"}</TableCell>
                      <TableCell>
                        {getAverageRating(feedback) ? (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{getAverageRating(feedback)}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant={feedback.consent_type === 'quote' ? 'default' : 'secondary'}>
                          {consentLabels[feedback.consent_type || 'internal']}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedFeedback(feedback)}
                            >
                              <Eye className="w-4 h-4 ml-1" />
                              צפייה
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh]" dir="rtl">
                            <DialogHeader>
                              <DialogTitle>פרטי משוב מוסדי</DialogTitle>
                            </DialogHeader>
                            <ScrollArea className="h-[60vh] pr-4">
                              {selectedFeedback && (
                                <div className="space-y-6">
                                  {/* Institution Details */}
                                  <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
                                    <h3 className="font-semibold flex items-center gap-2">
                                      <Building2 className="w-4 h-4" />
                                      פרטי המוסד
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                      <div>
                                        <span className="text-muted-foreground">סוג מוסד:</span>
                                        <p className="font-medium">{institutionTypeLabels[selectedFeedback.institution_type]}</p>
                                      </div>
                                      {selectedFeedback.institution_name && (
                                        <div>
                                          <span className="text-muted-foreground">שם המוסד:</span>
                                          <p className="font-medium">{selectedFeedback.institution_name}</p>
                                        </div>
                                      )}
                                      {selectedFeedback.respondent_name && (
                                        <div className="flex items-center gap-1">
                                          <User className="w-3 h-3 text-muted-foreground" />
                                          <span className="text-muted-foreground">שם הממלא:</span>
                                          <p className="font-medium">{selectedFeedback.respondent_name}</p>
                                        </div>
                                      )}
                                      {selectedFeedback.respondent_contact && (
                                        <div className="flex items-center gap-1">
                                          <Phone className="w-3 h-3 text-muted-foreground" />
                                          <span className="text-muted-foreground">פרטי קשר:</span>
                                          <p className="font-medium">{selectedFeedback.respondent_contact}</p>
                                        </div>
                                      )}
                                      <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3 text-muted-foreground" />
                                        <span className="text-muted-foreground">תאריך:</span>
                                        <p className="font-medium">
                                          {format(new Date(selectedFeedback.created_at), "dd/MM/yyyy HH:mm", { locale: he })}
                                        </p>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Ratings */}
                                  <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
                                    <h3 className="font-semibold flex items-center gap-2">
                                      <Star className="w-4 h-4" />
                                      דירוגים
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between items-center">
                                        <span>בהירות תפקידים וגבולות:</span>
                                        <StarRating rating={selectedFeedback.clarity_rating} />
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>היענות וזמינות:</span>
                                        <StarRating rating={selectedFeedback.responsiveness_rating} />
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>התנהלות מקצועית של המתנדבים:</span>
                                        <StarRating rating={selectedFeedback.conduct_rating} />
                                      </div>
                                      <div className="flex justify-between items-center">
                                        <span>תרומה לרציפות הטיפול:</span>
                                        <StarRating rating={selectedFeedback.continuity_rating} />
                                      </div>
                                    </div>
                                  </div>

                                  {/* Text Responses */}
                                  {selectedFeedback.patient_contribution && (
                                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                                      <h3 className="font-semibold">תרומה למטופל ולמשפחה</h3>
                                      <p className="text-sm">{selectedFeedback.patient_contribution}</p>
                                    </div>
                                  )}

                                  {selectedFeedback.volunteer_integration && (
                                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                                      <h3 className="font-semibold">שילוב המתנדבים</h3>
                                      <p className="text-sm">{selectedFeedback.volunteer_integration}</p>
                                    </div>
                                  )}

                                  {selectedFeedback.institutional_value && (
                                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                                      <h3 className="font-semibold">ערך מוסדי</h3>
                                      <p className="text-sm">{selectedFeedback.institutional_value}</p>
                                    </div>
                                  )}

                                  {selectedFeedback.improvement && (
                                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                                      <h3 className="font-semibold">הצעות לשיפור</h3>
                                      <p className="text-sm">{selectedFeedback.improvement}</p>
                                    </div>
                                  )}

                                  {selectedFeedback.additional_notes && (
                                    <div className="space-y-2 p-4 bg-muted/30 rounded-lg">
                                      <h3 className="font-semibold">הערות נוספות</h3>
                                      <p className="text-sm">{selectedFeedback.additional_notes}</p>
                                    </div>
                                  )}

                                  {/* Consent */}
                                  <div className="p-4 bg-muted/30 rounded-lg">
                                    <h3 className="font-semibold mb-2">הסכמה לשימוש</h3>
                                    <Badge>{consentLabels[selectedFeedback.consent_type || 'internal']}</Badge>
                                  </div>
                                </div>
                              )}
                            </ScrollArea>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminInstitutionalFeedback;
