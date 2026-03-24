import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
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
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { ArrowRight, Eye, Trash2 } from "lucide-react";
import { CSVImport } from "@/components/admin/CSVImport";

interface VolunteerRegistration {
  id: string;
  first_name: string;
  last_name: string;
  id_number: string;
  birth_date: string;
  address: string;
  phone: string;
  email: string;
  region: string;
  volunteer_types: string[];
  status: string;
  admin_notes: string | null;
  created_at: string;
}

const AdminVolunteers = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState<VolunteerRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegistration, setSelectedRegistration] = useState<VolunteerRegistration | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  useEffect(() => {
    checkAuth();
    fetchRegistrations();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
    }
  };

  const fetchRegistrations = async () => {
    try {
      const { data, error } = await supabase
        .from("volunteer_registrations")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setRegistrations(data || []);
    } catch (error) {
      console.error("Error fetching registrations:", error);
      toast.error("שגיאה בטעינת רישומי המתנדבים");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם אתה בטוח שברצונך למחוק רישום זה?")) return;

    try {
      const { error } = await supabase
        .from("volunteer_registrations")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast.success("הרישום נמחק בהצלחה");
      fetchRegistrations();
    } catch (error) {
      console.error("Error deleting registration:", error);
      toast.error("שגיאה במחיקת הרישום");
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("volunteer_registrations")
        .update({ status })
        .eq("id", id);

      if (error) throw error;
      toast.success("הסטטוס עודכן בהצלחה");
      fetchRegistrations();
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("שגיאה בעדכון הסטטוס");
    }
  };

  const handleUpdateNotes = async (id: string, notes: string) => {
    try {
      const { error } = await supabase
        .from("volunteer_registrations")
        .update({ admin_notes: notes })
        .eq("id", id);

      if (error) throw error;
      toast.success("ההערות עודכנו בהצלחה");
      fetchRegistrations();
    } catch (error) {
      console.error("Error updating notes:", error);
      toast.error("שגיאה בעדכון ההערות");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "contacted":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "ממתין";
      case "approved":
        return "אושר";
      case "rejected":
        return "נדחה";
      case "contacted":
        return "יצרנו קשר";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">טוען...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white p-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-purple-900">ניהול מתנדבים</h1>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => navigate("/admin/donors")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              תורמים
            </Button>
            <Button onClick={() => navigate("/admin/testimonials")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              מכתבי תודה
            </Button>
            <Button onClick={() => navigate("/admin/newsletters")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              ידעונים
            </Button>
            <Button onClick={() => navigate("/admin/moments")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              רגעי אור
            </Button>
            <Button onClick={() => navigate("/admin/memory")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              מסע זכרון
            </Button>
            <Button onClick={() => navigate("/admin/documents")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              מסמכים
            </Button>
            <Button onClick={() => navigate("/admin/ambulance")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              אמבולנס
            </Button>
            <Button onClick={() => navigate("/admin/in-kind-donations")} variant="outline">
              <ArrowRight className="ml-2 h-4 w-4" />
              תרומות בעין
            </Button>
          </div>
        </div>

        {/* CSV Import */}
        <div className="mb-8">
          <CSVImport
            title="ייבוא מתנדבים מ-CSV"
            description="ייבא רשימת מתנדבים מקובץ CSV או Excel"
            expectedColumns={[
              { csvColumn: "first_name", dbColumn: "first_name", required: true },
              { csvColumn: "last_name", dbColumn: "last_name", required: true },
              { csvColumn: "email", dbColumn: "email", required: true },
              { csvColumn: "phone", dbColumn: "phone", required: true },
              { csvColumn: "id_number", dbColumn: "id_number", required: true },
              { csvColumn: "birth_date", dbColumn: "birth_date" },
              { csvColumn: "address", dbColumn: "address" },
              { csvColumn: "region", dbColumn: "region" },
              { csvColumn: "volunteer_types", dbColumn: "volunteer_types" },
            ]}
            onImport={async (data) => {
              let success = 0;
              let failed = 0;
              const errors: string[] = [];

              for (const row of data) {
                if (!row.email || !row.first_name || !row.last_name || !row.phone || !row.id_number) {
                  failed++;
                  errors.push(`שורה חסרה שדות חובה`);
                  continue;
                }

                const volunteerData = {
                  first_name: row.first_name,
                  last_name: row.last_name,
                  email: row.email,
                  phone: row.phone,
                  id_number: row.id_number,
                  birth_date: row.birth_date || new Date().toISOString().split('T')[0],
                  address: row.address || '',
                  region: row.region || 'center',
                  volunteer_types: row.volunteer_types ? 
                    (typeof row.volunteer_types === 'string' ? row.volunteer_types.split(',').map((t: string) => t.trim()) : row.volunteer_types) 
                    : ['general'],
                  status: 'pending',
                };

                const { error } = await supabase
                  .from("volunteer_registrations")
                  .insert(volunteerData);

                if (error) {
                  failed++;
                  errors.push(`${row.email}: ${error.message}`);
                } else {
                  success++;
                }
              }

              fetchRegistrations();
              return { success, failed, errors };
            }}
          />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">רישומי מתנדבים ({registrations.length})</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">שם מלא</TableHead>
                  <TableHead className="text-right">אימייל</TableHead>
                  <TableHead className="text-right">טלפון</TableHead>
                  <TableHead className="text-right">אזור</TableHead>
                  <TableHead className="text-right">סטטוס</TableHead>
                  <TableHead className="text-right">תאריך רישום</TableHead>
                  <TableHead className="text-right">פעולות</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((registration) => (
                  <TableRow key={registration.id}>
                    <TableCell className="font-medium">
                      {registration.first_name} {registration.last_name}
                    </TableCell>
                    <TableCell>{registration.email}</TableCell>
                    <TableCell>{registration.phone}</TableCell>
                    <TableCell>{registration.region}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          registration.status
                        )}`}
                      >
                        {getStatusText(registration.status)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {new Date(registration.created_at).toLocaleDateString("he-IL")}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedRegistration(registration);
                            setViewDialogOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(registration.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" dir="rtl">
          <DialogHeader>
            <DialogTitle>פרטי המתנדב</DialogTitle>
          </DialogHeader>
          {selectedRegistration && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>שם פרטי</Label>
                  <p className="text-sm mt-1">{selectedRegistration.first_name}</p>
                </div>
                <div>
                  <Label>שם משפחה</Label>
                  <p className="text-sm mt-1">{selectedRegistration.last_name}</p>
                </div>
                <div>
                  <Label>תעודת זהות</Label>
                  <p className="text-sm mt-1">{selectedRegistration.id_number}</p>
                </div>
                <div>
                  <Label>תאריך לידה</Label>
                  <p className="text-sm mt-1">
                    {new Date(selectedRegistration.birth_date).toLocaleDateString("he-IL")}
                  </p>
                </div>
                <div>
                  <Label>טלפון</Label>
                  <p className="text-sm mt-1">{selectedRegistration.phone}</p>
                </div>
                <div>
                  <Label>אימייל</Label>
                  <p className="text-sm mt-1">{selectedRegistration.email}</p>
                </div>
                <div className="col-span-2">
                  <Label>כתובת</Label>
                  <p className="text-sm mt-1">{selectedRegistration.address}</p>
                </div>
                <div>
                  <Label>אזור</Label>
                  <p className="text-sm mt-1">{selectedRegistration.region}</p>
                </div>
              </div>

              <div>
                <Label>תחומי התנדבות</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedRegistration.volunteer_types.map((type, index) => (
                    <span
                      key={index}
                      className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Label>סטטוס</Label>
                <Select
                  value={selectedRegistration.status}
                  onValueChange={(value) =>
                    handleUpdateStatus(selectedRegistration.id, value)
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">ממתין</SelectItem>
                    <SelectItem value="contacted">יצרנו קשר</SelectItem>
                    <SelectItem value="approved">אושר</SelectItem>
                    <SelectItem value="rejected">נדחה</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>הערות מנהל</Label>
                <Textarea
                  value={selectedRegistration.admin_notes || ""}
                  onChange={(e) => {
                    setSelectedRegistration({
                      ...selectedRegistration,
                      admin_notes: e.target.value,
                    });
                  }}
                  onBlur={(e) =>
                    handleUpdateNotes(selectedRegistration.id, e.target.value)
                  }
                  placeholder="הוסף הערות..."
                  className="mt-1"
                  rows={4}
                />
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-500">
                  נרשם ב: {new Date(selectedRegistration.created_at).toLocaleString("he-IL")}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminVolunteers;