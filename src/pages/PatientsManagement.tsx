import { useEffect, useState } from "react";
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
import { Plus, ArrowRight, Pencil, Trash2 } from "lucide-react";

export default function PatientsManagement() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    id_number: "",
    age: "",
    gender: "",
    medical_condition: "",
    region: "",
    city: "",
    address: "",
    phone: "",
    emergency_contact_name: "",
    emergency_contact_phone: "",
    emergency_contact_email: "",
    preferred_language: "hebrew",
    notes: "",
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
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("patients")
        .select("*")
        .order("full_name");

      if (error) throw error;
      setPatients(data || []);
    } catch (error) {
      console.error("Error fetching patients:", error);
      toast.error("שגיאה בטעינת מטופלים");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      full_name: "",
      id_number: "",
      age: "",
      gender: "",
      medical_condition: "",
      region: "",
      city: "",
      address: "",
      phone: "",
      emergency_contact_name: "",
      emergency_contact_phone: "",
      emergency_contact_email: "",
      preferred_language: "hebrew",
      notes: "",
    });
    setEditingPatient(null);
  };

  const handleEdit = (patient: any) => {
    setEditingPatient(patient);
    setFormData({
      full_name: patient.full_name || "",
      id_number: patient.id_number || "",
      age: patient.age?.toString() || "",
      gender: patient.gender || "",
      medical_condition: patient.medical_condition || "",
      region: patient.region || "",
      city: patient.city || "",
      address: patient.address || "",
      phone: patient.phone || "",
      emergency_contact_name: patient.emergency_contact_name || "",
      emergency_contact_phone: patient.emergency_contact_phone || "",
      emergency_contact_email: patient.emergency_contact_email || "",
      preferred_language: patient.preferred_language || "hebrew",
      notes: patient.notes || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.emergency_contact_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emergency_contact_email)) {
      toast.error("נא להזין כתובת אימייל תקינה של מלווה המטופל");
      return;
    }
    
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error("אינך מחובר למערכת");
        return;
      }

      const patientData = {
        ...formData,
        age: formData.age ? parseInt(formData.age) : null,
        region: formData.region as any,
        created_by: user.id,
      };

      if (editingPatient) {
        const { error } = await supabase
          .from("patients")
          .update(patientData)
          .eq("id", editingPatient.id);

        if (error) throw error;
        toast.success("המטופל עודכן בהצלחה");
      } else {
        const { error } = await supabase.from("patients").insert(patientData as any);

        if (error) throw error;
        toast.success("המטופל נוסף בהצלחה");
      }

      setIsDialogOpen(false);
      resetForm();
      fetchPatients();
    } catch (error: any) {
      console.error("Error saving patient:", error);
      toast.error(error.message || "שגיאה בשמירת נתונים");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם אתה בטוח שברצונך למחוק מטופל זה?")) return;

    try {
      const { error } = await supabase.from("patients").delete().eq("id", id);

      if (error) throw error;
      toast.success("המטופל נמחק בהצלחה");
      fetchPatients();
    } catch (error: any) {
      console.error("Error deleting patient:", error);
      toast.error(error.message || "שגיאה במחיקת מטופל");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <Button
        variant="ghost"
        onClick={() => navigate("/events-management")}
        className="mb-6"
      >
        <ArrowRight className="ml-2 h-4 w-4" />
        חזרה לדף הראשי
      </Button>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">ניהול מטופלים</h1>

        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              הוסף מטופל
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle>
                {editingPatient ? "עריכת מטופל" : "הוספת מטופל חדש"}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">שם מלא *</Label>
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="id_number">ת.ז. *</Label>
                  <Input
                    id="id_number"
                    value={formData.id_number}
                    onChange={(e) =>
                      setFormData({ ...formData, id_number: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">גיל</Label>
                  <Input
                    type="number"
                    id="age"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">מין</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) =>
                      setFormData({ ...formData, gender: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="בחר" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">זכר</SelectItem>
                      <SelectItem value="female">נקבה</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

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
                <Label htmlFor="address">כתובת</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">טלפון</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="medical_condition">מצב רפואי</Label>
                <Textarea
                  id="medical_condition"
                  value={formData.medical_condition}
                  onChange={(e) =>
                    setFormData({ ...formData, medical_condition: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_name">שם איש קשר חירום</Label>
                  <Input
                    id="emergency_contact_name"
                    value={formData.emergency_contact_name}
                    onChange={(e) =>
                      setFormData({ ...formData, emergency_contact_name: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_phone">טלפון איש קשר חירום</Label>
                  <Input
                    id="emergency_contact_phone"
                    value={formData.emergency_contact_phone}
                    onChange={(e) =>
                      setFormData({ ...formData, emergency_contact_phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergency_contact_email">
                  אימייל מלווה המטופל <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="emergency_contact_email"
                  type="email"
                  value={formData.emergency_contact_email}
                  onChange={(e) =>
                    setFormData({ ...formData, emergency_contact_email: e.target.value })
                  }
                  placeholder="example@email.com"
                  required
                  dir="ltr"
                />
                <p className="text-xs text-muted-foreground">
                  שדה חובה - נדרש לשליחת שאלוני משוב
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferred_language">שפה מועדפת</Label>
                <Select
                  value={formData.preferred_language}
                  onValueChange={(value) =>
                    setFormData({ ...formData, preferred_language: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hebrew">עברית</SelectItem>
                    <SelectItem value="russian">רוסית</SelectItem>
                    <SelectItem value="arabic">ערבית</SelectItem>
                    <SelectItem value="english">אנגלית</SelectItem>
                    <SelectItem value="amharic">אמהרית</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">הערות</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={3}
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? "שומר..." : editingPatient ? "עדכן" : "הוסף"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsDialogOpen(false);
                    resetForm();
                  }}
                >
                  ביטול
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>שם מלא</TableHead>
              <TableHead>ת.ז.</TableHead>
              <TableHead>גיל</TableHead>
              <TableHead>עיר</TableHead>
              <TableHead>אזור</TableHead>
              <TableHead>טלפון</TableHead>
              <TableHead className="text-left">פעולות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  טוען נתונים...
                </TableCell>
              </TableRow>
            ) : patients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  לא נמצאו מטופלים
                </TableCell>
              </TableRow>
            ) : (
              patients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.full_name}</TableCell>
                  <TableCell>{patient.id_number}</TableCell>
                  <TableCell>{patient.age || "-"}</TableCell>
                  <TableCell>{patient.city}</TableCell>
                  <TableCell>{patient.region}</TableCell>
                  <TableCell>{patient.phone || "-"}</TableCell>
                  <TableCell className="text-left">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(patient)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(patient.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
