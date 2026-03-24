import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2 } from "lucide-react";
import { z } from "zod";

const updateSchema = z.object({
  updatedBy: z.string()
    .trim()
    .min(2, { message: "השם חייב להכיל לפחות 2 תווים" })
    .max(100, { message: "השם חייב להכיל עד 100 תווים" }),
  notes: z.string()
    .trim()
    .max(500, { message: "ההערות חייבות להכיל עד 500 תווים" }),
  status: z.enum(['pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'question'], {
    errorMap: () => ({ message: "נא לבחור סטטוס תקין" })
  })
});

export default function AmbulanceStatusUpdate() {
  const { id } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [request, setRequest] = useState<any>(null);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [updatedBy, setUpdatedBy] = useState("");

  useEffect(() => {
    loadRequest();
  }, [id]);

  const loadRequest = async () => {
    try {
      const { data, error } = await supabase
        .from("ambulance_requests")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      setRequest(data);
      setStatus(data.status || "pending");
      setNotes(data.ambulance_notes || "");
      setLoading(false);
    } catch (error: any) {
      console.error("Error loading request:", error);
      toast({
        title: "שגיאה",
        description: "לא ניתן לטעון את הבקשה",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate input
    const validation = updateSchema.safeParse({
      updatedBy: updatedBy,
      notes: notes,
      status: status
    });

    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: "שגיאה בתיקוף",
        description: firstError.message,
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);

    try {
      const validatedData = validation.data;
      
      const { error } = await supabase
        .from("ambulance_requests")
        .update({
          status: validatedData.status,
          ambulance_notes: validatedData.notes,
          ambulance_updated_at: new Date().toISOString(),
          ambulance_updated_by: validatedData.updatedBy,
        })
        .eq("id", id);

      if (error) throw error;

      setSubmitted(true);
      toast({
        title: "עודכן בהצלחה",
        description: "הסטטוס עודכן במערכת",
      });
    } catch (error: any) {
      console.error("Error updating request:", error);
      toast({
        title: "שגיאה",
        description: "לא ניתן לעדכן את הסטטוס",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-lg">בקשה לא נמצאה</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">עודכן בהצלחה!</h2>
            <p className="text-muted-foreground">
              העדכון נשלח למערכת משעול החיים
            </p>
            <Button onClick={() => setSubmitted(false)} className="mt-4">
              עדכן שוב
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container max-w-2xl mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">עדכון סטטוס - יוסי אמבולנס</CardTitle>
            <p className="text-sm text-muted-foreground">
              בקשה מתאריך: {new Date(request.request_date).toLocaleDateString('he-IL')}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Request Summary */}
              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h3 className="font-semibold">פרטי הבקשה</h3>
                <div className="text-sm space-y-1">
                  <p><strong>מטופל:</strong> {request.patient_name}</p>
                  <p><strong>תאריך נסיעה:</strong> {new Date(request.trip_date).toLocaleDateString('he-IL')}</p>
                  <p><strong>שעת איסוף:</strong> {request.trip_time}</p>
                  <p><strong>מ:</strong> {request.pickup_address}</p>
                  <p><strong>אל:</strong> {request.destination_address}</p>
                </div>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="updatedBy">שם המעדכן *</Label>
                <Input
                  id="updatedBy"
                  value={updatedBy}
                  onChange={(e) => setUpdatedBy(e.target.value)}
                  placeholder="שם מלא"
                  maxLength={100}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  {updatedBy.length}/100 תווים
                </p>
              </div>

              {/* Status */}
              <div className="space-y-2">
                <Label htmlFor="status">סטטוס *</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">ממתין לטיפול</SelectItem>
                    <SelectItem value="confirmed">אושר - מתואם</SelectItem>
                    <SelectItem value="in_progress">בביצוע</SelectItem>
                    <SelectItem value="completed">בוצע</SelectItem>
                    <SelectItem value="cancelled">בוטל</SelectItem>
                    <SelectItem value="question">יש שאלות/הבהרות</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">הערות / שאלות / הבהרות</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="הוסף הערות, שאלות או פרטים נוספים..."
                  maxLength={500}
                  rows={6}
                />
                <p className="text-xs text-muted-foreground">
                  {notes.length}/500 תווים
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    שולח עדכון...
                  </>
                ) : (
                  "שלח עדכון"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
