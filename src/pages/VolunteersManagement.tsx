import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Plus, ArrowRight, Pencil, Trash2 } from "lucide-react";

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const LANGUAGES = ["עברית", "רוסית", "ערבית", "אנגלית", "אמהרית"];

export default function VolunteersManagement() {
  const navigate = useNavigate();
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    specialty: "",
    specialty_description: "",
    region: "",
    available_days: [] as string[],
    available_hours: "",
    has_vehicle: false,
    is_mobile: false,
    languages: ["hebrew"] as string[],
    insurance_valid_until: "",
    is_active: true,
    notes: "",
  });

  useEffect(() => {
    checkAuth();
    fetchVolunteers();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate("/staff-login");
    }
  };

  const fetchVolunteers = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("volunteer_specialists")
        .select("*")
        .order("full_name");

      if (error) throw error;
      setVolunteers(data || []);
    } catch (error) {
      console.error("Error fetching volunteers:", error);
      toast.error("שגיאה בטעינת מתנדבים");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      full_name: "",
      email: "",
      phone: "",
      specialty: "",
      specialty_description: "",
      region: "",
      available_days: [],
      available_hours: "",
      has_vehicle: false,
      is_mobile: false,
      languages: ["hebrew"],
      insurance_valid_until: "",
      is_active: true,
      notes: "",
    });
    setEditingVolunteer(null);
  };

  const handleEdit = (volunteer: any) => {
    setEditingVolunteer(volunteer);
    setFormData({
      full_name: volunteer.full_name || "",
      email: volunteer.email || "",
      phone: volunteer.phone || "",
      specialty: volunteer.specialty || "",
      specialty_description: volunteer.specialty_description || "",
      region: volunteer.region || "",
      available_days: volunteer.available_days || [],
      available_hours: volunteer.available_hours || "",
      has_vehicle: volunteer.has_vehicle || false,
      is_mobile: volunteer.is_mobile || false,
      languages: volunteer.languages || ["hebrew"],
      insurance_valid_until: volunteer.insurance_valid_until || "",
      is_active: volunteer.is_active !== false,
      notes: volunteer.notes || "",
    });
    setIsDialogOpen(true);
  };

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      available_days: prev.available_days.includes(day)
        ? prev.available_days.filter((d) => d !== day)
        : [...prev.available_days, day],
    }));
  };

  const handleLanguageToggle = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const volunteerData = {
        ...formData,
        region: formData.region as any,
        specialty: formData.specialty as any,
      };

      if (editingVolunteer) {
        const { error } = await supabase
          .from("volunteer_specialists")
          .update(volunteerData)
          .eq("id", editingVolunteer.id);

        if (error) throw error;
        toast.success("המתנדב עודכן בהצלחה");
      } else {
        const { error } = await supabase
          .from("volunteer_specialists")
          .insert(volunteerData as any);

        if (error) throw error;
        toast.success("המתנדב נוסף בהצלחה");
      }

      setIsDialogOpen(false);
      resetForm();
      fetchVolunteers();
    } catch (error: any) {
      console.error("Error saving volunteer:", error);
      toast.error(error.message || "שגיאה בשמירת נתונים");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם אתה בטוח שברצונך למחוק מתנדב זה?")) return;

    try {
      const { error } = await supabase
        .from("volunteer_specialists")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast.success("המתנדב נמחק בהצלחה");
      fetchVolunteers();
    } catch (error: any) {
      console.error("Error deleting volunteer:", error);
      toast.error(error.message || "שגיאה במחיקת מתנדב");
    }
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
        <h1 className="text-3xl font-bold">ניהול מתנדבים</h1>

        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              הוסף מתנדב
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle>
                {editingVolunteer ? "עריכת מתנדב" : "הוספת מתנדב חדש"}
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
                  <Label htmlFor="phone">טלפון *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">אימייל</Label>
                  <Input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialty">תחום התמחות *</Label>
                  <Select
                    value={formData.specialty}
                    onValueChange={(value) =>
                      setFormData({ ...formData, specialty: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="בחר תחום" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social_worker">עו"ס</SelectItem>
                      <SelectItem value="psychologist">פסיכולוג</SelectItem>
                      <SelectItem value="manicurist">מניקוריסטית</SelectItem>
                      <SelectItem value="hairdresser">ספר</SelectItem>
                      <SelectItem value="musician">מוסיקאי</SelectItem>
                      <SelectItem value="driver">נהג</SelectItem>
                      <SelectItem value="doctor">רופא</SelectItem>
                      <SelectItem value="lawyer">עו"ד</SelectItem>
                      <SelectItem value="therapist">מטפל</SelectItem>
                      <SelectItem value="other">אחר</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialty_description">תיאור התמחות</Label>
                <Textarea
                  id="specialty_description"
                  value={formData.specialty_description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      specialty_description: e.target.value,
                    })
                  }
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="region">אזור פעילות *</Label>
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
                <Label>ימי זמינות</Label>
                <div className="grid grid-cols-4 gap-2">
                  {DAYS.map((day) => (
                    <div key={day} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={day}
                        checked={formData.available_days.includes(day)}
                        onCheckedChange={() => handleDayToggle(day)}
                      />
                      <Label htmlFor={day} className="cursor-pointer text-sm">
                        {day}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="available_hours">שעות זמינות</Label>
                <Input
                  id="available_hours"
                  value={formData.available_hours}
                  onChange={(e) =>
                    setFormData({ ...formData, available_hours: e.target.value })
                  }
                  placeholder="לדוגמה: 09:00-17:00"
                />
              </div>

              <div className="space-y-2">
                <Label>שפות</Label>
                <div className="grid grid-cols-3 gap-2">
                  {LANGUAGES.map((lang) => (
                    <div key={lang} className="flex items-center space-x-2 space-x-reverse">
                      <Checkbox
                        id={lang}
                        checked={formData.languages.includes(lang)}
                        onCheckedChange={() => handleLanguageToggle(lang)}
                      />
                      <Label htmlFor={lang} className="cursor-pointer text-sm">
                        {lang}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="has_vehicle"
                    checked={formData.has_vehicle}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, has_vehicle: checked as boolean })
                    }
                  />
                  <Label htmlFor="has_vehicle" className="cursor-pointer">
                    יש רכב
                  </Label>
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="is_mobile"
                    checked={formData.is_mobile}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, is_mobile: checked as boolean })
                    }
                  />
                  <Label htmlFor="is_mobile" className="cursor-pointer">
                    נייד
                  </Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="insurance_valid_until">תוקף ביטוח</Label>
                <Input
                  type="date"
                  id="insurance_valid_until"
                  value={formData.insurance_valid_until}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      insurance_valid_until: e.target.value,
                    })
                  }
                />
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

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_active: checked as boolean })
                  }
                />
                <Label htmlFor="is_active" className="cursor-pointer">
                  פעיל
                </Label>
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? "שומר..." : editingVolunteer ? "עדכן" : "הוסף"}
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
              <TableHead>תחום</TableHead>
              <TableHead>אזור</TableHead>
              <TableHead>טלפון</TableHead>
              <TableHead>סטטוס</TableHead>
              <TableHead className="text-left">פעולות</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8">
                  טוען נתונים...
                </TableCell>
              </TableRow>
            ) : volunteers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8">
                  לא נמצאו מתנדבים
                </TableCell>
              </TableRow>
            ) : (
              volunteers.map((volunteer) => (
                <TableRow key={volunteer.id}>
                  <TableCell className="font-medium">
                    {volunteer.full_name}
                  </TableCell>
                  <TableCell>{getSpecialtyText(volunteer.specialty)}</TableCell>
                  <TableCell>{volunteer.region}</TableCell>
                  <TableCell>{volunteer.phone}</TableCell>
                  <TableCell>
                    {volunteer.is_active ? (
                      <Badge variant="default">פעיל</Badge>
                    ) : (
                      <Badge variant="secondary">לא פעיל</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-left">
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(volunteer)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(volunteer.id)}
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
