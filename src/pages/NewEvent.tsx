import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function NewEvent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    patient_id: "",
    event_type: "",
    event_description: "",
    region: "",
    city: "",
    address: "",
    requested_date: "",
    requested_time: "",
    duration_hours: "",
    requires_medical_transport: false,
    transport_notes: "",
  });

  useEffect(() => {
    checkAuth();
    fetchPatients();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/staff-login");
    }
  };

  const fetchPatients = async () => {
    const { data, error } = await supabase
      .from("patients")
      .select("id, full_name, id_number, region, city")
      .order("full_name");

    if (error) {
      toast.error("שגיאה בטעינת מטופלים");
      return;
    }

    setPatients(data || []);
  };

  const handlePatientSelect = (patientId: string) => {
    const patient = patients.find((p) => p.id === patientId);
    if (patient) {
      setFormData({
        ...formData,
        patient_id: patientId,
        region: patient.region,
        city: patient.city,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error("אינך מחובר למערכת");
        return;
      }

      const { error } = await supabase.from("events").insert({
        patient_id: formData.patient_id,
        event_type: formData.event_type as any,
        event_description: formData.event_description,
        region: formData.region as any,
        city: formData.city,
        address: formData.address,
        requested_date: formData.requested_date,
        requested_time: formData.requested_time,
        duration_hours: formData.duration_hours ? parseFloat(formData.duration_hours) : null,
        requires_medical_transport: formData.requires_medical_transport,
        transport_notes: formData.transport_notes,
        created_by: user.id,
      });

      if (error) throw error;

      toast.success("האירוע נוצר בהצלחה");
      navigate("/events-management");
    } catch (error: any) {
      console.error("Error creating event:", error);
      toast.error(error.message || "שגיאה ביצירת אירוע");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl" dir="rtl">
      <Button
        variant="ghost"
        onClick={() => navigate("/events-management")}
        className="mb-6"
      >
        <ArrowRight className="ml-2 h-4 w-4" />
        חזרה לדף הראשי
      </Button>

      <Card className="p-8">
        <h1 className="text-3xl font-bold mb-6">פתיחת אירוע חדש</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Selection */}
          <div className="space-y-2">
            <Label htmlFor="patient_id">מטופל *</Label>
            <Select
              value={formData.patient_id}
              onValueChange={handlePatientSelect}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="בחר מטופל" />
              </SelectTrigger>
              <SelectContent>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.full_name} - {patient.id_number}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              variant="link"
              onClick={() => navigate("/events-management/patients")}
              className="p-0 h-auto"
            >
              + הוסף מטופל חדש
            </Button>
          </div>

          {/* Event Type */}
          <div className="space-y-2">
            <Label htmlFor="event_type">סוג אירוע *</Label>
            <Select
              value={formData.event_type}
              onValueChange={(value) =>
                setFormData({ ...formData, event_type: value })
              }
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="בחר סוג אירוע" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last_wish">משאלה אחרונה</SelectItem>
                <SelectItem value="welfare_activity">פעילות רווחה</SelectItem>
                <SelectItem value="visit">ביקור</SelectItem>
                <SelectItem value="emotional_therapy">טיפול רגשי</SelectItem>
                <SelectItem value="paramedical_therapy">טיפול פארה-רפואי</SelectItem>
                <SelectItem value="other">אחר</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="event_description">תיאור האירוע *</Label>
            <Textarea
              id="event_description"
              value={formData.event_description}
              onChange={(e) =>
                setFormData({ ...formData, event_description: e.target.value })
              }
              rows={4}
              required
            />
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="region">אזור *</Label>
              <Select
                value={formData.region}
                onValueChange={(value) =>
                  setFormData({ ...formData, region: value })
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="בחר אזור" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="north">צפון</SelectItem>
                  <SelectItem value="center">מרכז</SelectItem>
                  <SelectItem value="south">דרום</SelectItem>
                  <SelectItem value="jerusalem">ירושלים</SelectItem>
                  <SelectItem value="haifa">חיפה</SelectItem>
                  <SelectItem value="sharon">השרון</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">עיר *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">כתובת מלאה *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              required
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="requested_date">תאריך *</Label>
              <Input
                type="date"
                id="requested_date"
                value={formData.requested_date}
                onChange={(e) =>
                  setFormData({ ...formData, requested_date: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requested_time">שעה *</Label>
              <Input
                type="time"
                id="requested_time"
                value={formData.requested_time}
                onChange={(e) =>
                  setFormData({ ...formData, requested_time: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration_hours">משך (שעות)</Label>
              <Input
                type="number"
                step="0.5"
                id="duration_hours"
                value={formData.duration_hours}
                onChange={(e) =>
                  setFormData({ ...formData, duration_hours: e.target.value })
                }
                placeholder="2.5"
              />
            </div>
          </div>

          {/* Medical Transport */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Checkbox
                id="requires_medical_transport"
                checked={formData.requires_medical_transport}
                onCheckedChange={(checked) =>
                  setFormData({
                    ...formData,
                    requires_medical_transport: checked as boolean,
                  })
                }
              />
              <Label htmlFor="requires_medical_transport" className="cursor-pointer">
                דרוש הובלה רפואית (אמבולנס)
              </Label>
            </div>

            {formData.requires_medical_transport && (
              <div className="space-y-2">
                <Label htmlFor="transport_notes">הערות להובלה</Label>
                <Textarea
                  id="transport_notes"
                  value={formData.transport_notes}
                  onChange={(e) =>
                    setFormData({ ...formData, transport_notes: e.target.value })
                  }
                  rows={3}
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "שומר..." : "צור אירוע"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/events-management")}
            >
              ביטול
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
