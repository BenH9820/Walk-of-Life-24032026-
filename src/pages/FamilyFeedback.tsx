import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Star } from "lucide-react";

interface Survey {
  id: string;
  status: string;
  event_id: string;
  patient_id: string;
}

const FamilyFeedback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [formData, setFormData] = useState({
    overall_satisfaction: 0,
    service_quality: 0,
    response_time: 0,
    staff_professionalism: 0,
    needs_match: 0,
    would_recommend: "",
    what_went_well: "",
    what_could_improve: "",
    additional_comments: "",
    contact_name: "",
    contact_phone: "",
    contact_email: "",
  });

  useEffect(() => {
    if (!token) {
      toast.error("קישור לא תקין");
      navigate("/");
      return;
    }
    loadSurvey();
  }, [token]);

  const loadSurvey = async () => {
    try {
      const { data, error } = await supabase
        .from("family_feedback_surveys")
        .select("*")
        .eq("access_token", token)
        .single();

      if (error) throw error;

      if (data.status === "completed") {
        toast.info("שאלון זה כבר הושלם");
        navigate("/");
        return;
      }

      setSurvey(data);
    } catch (error: any) {
      console.error("Error loading survey:", error);
      toast.error("שגיאה בטעינת השאלון");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate ratings
    if (
      !formData.overall_satisfaction ||
      !formData.service_quality ||
      !formData.response_time ||
      !formData.staff_professionalism ||
      !formData.needs_match
    ) {
      toast.error("אנא דרג את כל השאלות");
      return;
    }

    if (!formData.would_recommend) {
      toast.error("אנא ענה על השאלה האם תמליץ לאחרים");
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase
        .from("family_feedback_surveys")
        .update({
          ...formData,
          would_recommend: formData.would_recommend === "yes",
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("access_token", token);

      if (error) throw error;

      toast.success("תודה רבה על המשוב!");
      setTimeout(() => navigate("/"), 2000);
    } catch (error: any) {
      console.error("Error submitting survey:", error);
      toast.error("שגיאה בשליחת השאלון");
    } finally {
      setSubmitting(false);
    }
  };

  const StarRating = ({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              className={`w-8 h-8 ${
                star <= value ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>טוען שאלון...</p>
        </div>
      </div>
    );
  }

  if (!survey) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 py-8 px-4" dir="rtl">
      <div className="container max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">שאלון משוב למשפחה</CardTitle>
            <CardDescription>
              תודה שבחרתם בעמותת "אולי היום" ללוות אתכם ואת יקירכם.
              המשוב שלכם חשוב לנו מאוד ויעזור לנו לשפר את השירות למשפחות נוספות.
              אנא הקדישו מספר דקות למילוי השאלון.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Rating Questions */}
              <div className="space-y-6">
                <StarRating
                  label="שביעות רצון כללית מהשירות"
                  value={formData.overall_satisfaction}
                  onChange={(v) => setFormData({ ...formData, overall_satisfaction: v })}
                />

                <StarRating
                  label="איכות השירות שקיבלתם"
                  value={formData.service_quality}
                  onChange={(v) => setFormData({ ...formData, service_quality: v })}
                />

                <StarRating
                  label="זמן תגובה וטיפול"
                  value={formData.response_time}
                  onChange={(v) => setFormData({ ...formData, response_time: v })}
                />

                <StarRating
                  label="מקצועיות הצוות"
                  value={formData.staff_professionalism}
                  onChange={(v) => setFormData({ ...formData, staff_professionalism: v })}
                />

                <StarRating
                  label="התאמה לצרכים של המטופל והמשפחה"
                  value={formData.needs_match}
                  onChange={(v) => setFormData({ ...formData, needs_match: v })}
                />
              </div>

              {/* Would Recommend */}
              <div className="space-y-2">
                <Label>האם תמליצו על השירות לאחרים?</Label>
                <RadioGroup
                  value={formData.would_recommend}
                  onValueChange={(v) => setFormData({ ...formData, would_recommend: v })}
                >
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="cursor-pointer">כן, בהחלט</Label>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="cursor-pointer">לא</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Open Text Questions */}
              <div className="space-y-2">
                <Label htmlFor="what_went_well">מה היה טוב במיוחד?</Label>
                <Textarea
                  id="what_went_well"
                  value={formData.what_went_well}
                  onChange={(e) => setFormData({ ...formData, what_went_well: e.target.value })}
                  placeholder="ספרו לנו מה אהבתם..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="what_could_improve">מה ניתן לשפר?</Label>
                <Textarea
                  id="what_could_improve"
                  value={formData.what_could_improve}
                  onChange={(e) => setFormData({ ...formData, what_could_improve: e.target.value })}
                  placeholder="ספרו לנו איך נוכל להשתפר..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additional_comments">הערות נוספות</Label>
                <Textarea
                  id="additional_comments"
                  value={formData.additional_comments}
                  onChange={(e) => setFormData({ ...formData, additional_comments: e.target.value })}
                  placeholder="כל דבר נוסף שתרצו לשתף..."
                  rows={3}
                />
              </div>

              {/* Optional Contact Info */}
              <div className="border-t pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  אם תרצו שניצור איתכם קשר בעקבות המשוב (לא חובה):
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact_name">שם</Label>
                    <Input
                      id="contact_name"
                      value={formData.contact_name}
                      onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact_phone">טלפון</Label>
                    <Input
                      id="contact_phone"
                      value={formData.contact_phone}
                      onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="contact_email">אימייל</Label>
                    <Input
                      id="contact_email"
                      type="email"
                      value={formData.contact_email}
                      onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "שולח..." : "שלח משוב"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FamilyFeedback;
