import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { LogOut, Users, FileText, Calendar, Heart, MessageSquare, Ambulance, HandHeart, Download, Mail, Gift, TrendingUp, BookOpen } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { CSVImport } from "@/components/admin/CSVImport";

interface Donor {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  mobile_phone?: string;
  date_of_birth?: string;
  donation_amount?: number;
  donation_currency?: string;
  donation_type: string;
  donation_date: string;
  donation_channel?: string;
  preferred_language?: string;
  lifetime_donations?: number;
  donation_count?: number;
  thank_you_sent?: boolean;
  city?: string;
  country?: string;
  campaign_name?: string;
  consent_updates?: boolean;
}

interface DonorStats {
  total_donors: number;
  total_donations: number;
  total_amount: number;
  birthdays_this_month: number;
  recent_donors: number;
}

export default function AdminDonors() {
  const navigate = useNavigate();
  const [donors, setDonors] = useState<Donor[]>([]);
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState<DonorStats>({
    total_donors: 0,
    total_donations: 0,
    total_amount: 0,
    birthdays_this_month: 0,
    recent_donors: 0,
  });

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile_phone: "",
    date_of_birth: "",
    gender: "",
    street_address: "",
    city: "",
    postal_code: "",
    country: "Israel",
    organization_name: "",
    job_title: "",
    donation_type: "monetary",
    donation_amount: "",
    donation_currency: "ILS",
    donation_date: new Date().toISOString().split('T')[0],
    donation_channel: "",
    preferred_language: "he",
    preferred_contact: "email",
    consent_updates: false,
    notes: "",
    source_of_connection: "",
    campaign_name: "",
  });

  useEffect(() => {
    checkAuth();
    fetchDonors();
    fetchStats();
  }, []);

  useEffect(() => {
    const filtered = donors.filter(donor =>
      donor.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.donation_channel?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDonors(filtered);
  }, [searchTerm, donors]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
    }
  };

  const fetchDonors = async () => {
    try {
      const { data, error } = await supabase
        .from("donors")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDonors(data || []);
      setFilteredDonors(data || []);
    } catch (error: any) {
      toast.error("שגיאה בטעינת נתוני תורמים");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const { data: donorsData } = await supabase
        .from("donors")
        .select("donation_amount, donation_count, lifetime_donations, date_of_birth, created_at");

      if (donorsData) {
        const currentMonth = new Date().getMonth();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const birthdaysThisMonth = donorsData.filter(d => {
          if (!d.date_of_birth) return false;
          const birthMonth = new Date(d.date_of_birth).getMonth();
          return birthMonth === currentMonth;
        }).length;

        const recentDonors = donorsData.filter(d => 
          new Date(d.created_at) >= thirtyDaysAgo
        ).length;

        const totalAmount = donorsData.reduce((sum, d) => sum + (d.lifetime_donations || d.donation_amount || 0), 0);
        const totalDonations = donorsData.reduce((sum, d) => sum + (d.donation_count || 1), 0);

        setStats({
          total_donors: donorsData.length,
          total_donations: totalDonations,
          total_amount: totalAmount,
          birthdays_this_month: birthdaysThisMonth,
          recent_donors: recentDonors,
        });
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const sendToZapier = async (donorData: any) => {
    try {
      const { data: settings } = await supabase
        .from('zapier_settings')
        .select('*')
        .eq('setting_key', 'donation_webhook')
        .eq('is_active', true)
        .single();

      if (settings?.webhook_url) {
        await fetch(settings.webhook_url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          mode: 'no-cors',
          body: JSON.stringify({
            donor_name: donorData.full_name,
            email: donorData.email,
            phone: donorData.mobile_phone,
            donation_amount: donorData.donation_amount,
            donation_date: donorData.donation_date,
            donation_channel: donorData.donation_channel,
            campaign_name: donorData.campaign_name,
            timestamp: new Date().toISOString(),
          }),
        });
      }
    } catch (error) {
      console.error('Error sending to Zapier:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const donorData = {
        ...formData,
        donation_amount: formData.donation_amount ? parseFloat(formData.donation_amount) : null,
        lifetime_donations: formData.donation_amount ? parseFloat(formData.donation_amount) : 0,
        donation_count: 1,
      };

      if (selectedDonor) {
        const { error } = await supabase
          .from("donors")
          .update(donorData)
          .eq("id", selectedDonor.id);

        if (error) throw error;
        toast.success("התורם עודכן בהצלחה");
      } else {
        const { data: newDonor, error } = await supabase
          .from("donors")
          .insert([donorData])
          .select()
          .single();

        if (error) throw error;

        // Send to Zapier for new donors
        if (newDonor) {
          await sendToZapier(newDonor);
        }

        // Send thank you email automatically
        if (newDonor) {
          await supabase.functions.invoke("send-donor-thank-you", {
            body: { donorId: newDonor.id },
          });
        }

        toast.success("התורם נוסף בהצלחה, נשלח מייל תודה ועודכן ב-Zapier");
      }

      resetForm();
      fetchDonors();
      fetchStats();
    } catch (error: any) {
      toast.error("שגיאה בשמירת נתוני התורם");
      console.error(error);
    }
  };

  const handleEdit = (donor: Donor) => {
    setSelectedDonor(donor);
    setFormData({
      full_name: donor.full_name || "",
      email: donor.email || "",
      mobile_phone: donor.mobile_phone || "",
      date_of_birth: donor.date_of_birth || "",
      gender: donor.date_of_birth || "",
      street_address: "",
      city: donor.city || "",
      postal_code: "",
      country: donor.country || "Israel",
      organization_name: "",
      job_title: "",
      donation_type: donor.donation_type || "monetary",
      donation_amount: donor.donation_amount?.toString() || "",
      donation_currency: donor.donation_currency || "ILS",
      donation_date: donor.donation_date || new Date().toISOString().split('T')[0],
      donation_channel: donor.donation_channel || "",
      preferred_language: donor.preferred_language || "he",
      preferred_contact: "email",
      consent_updates: donor.consent_updates || false,
      notes: "",
      source_of_connection: "",
      campaign_name: donor.campaign_name || "",
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("האם אתה בטוח שברצונך למחוק תורם זה?")) return;

    try {
      const { error } = await supabase
        .from("donors")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast.success("התורם נמחק בהצלחה");
      fetchDonors();
      fetchStats();
    } catch (error: any) {
      toast.error("שגיאה במחיקת התורם");
      console.error(error);
    }
  };

  const sendThankYou = async (donorId: string) => {
    try {
      await supabase.functions.invoke("send-donor-thank-you", {
        body: { donorId },
      });
      toast.success("מייל תודה נשלח בהצלחה");
      fetchDonors();
    } catch (error) {
      toast.error("שגיאה בשליחת מייל תודה");
      console.error(error);
    }
  };

  const exportToCSV = () => {
    const headers = [
      "שם מלא", "אימייל", "טלפון", "סוג תרומה", "סכום", "תאריך", "ערוץ תרומה", "עיר", "מדינה"
    ];
    
    const csvData = filteredDonors.map(donor => [
      donor.full_name,
      donor.email,
      donor.mobile_phone || "",
      donor.donation_type,
      donor.donation_amount || "",
      donor.donation_date,
      donor.donation_channel || "",
      donor.city || "",
      donor.country || "",
    ]);

    const csv = [
      headers.join(","),
      ...csvData.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `donors_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    toast.success("הקובץ יוצא בהצלחה");
  };

  const resetForm = () => {
    setSelectedDonor(null);
    setShowForm(false);
    setFormData({
      full_name: "",
      email: "",
      mobile_phone: "",
      date_of_birth: "",
      gender: "",
      street_address: "",
      city: "",
      postal_code: "",
      country: "Israel",
      organization_name: "",
      job_title: "",
      donation_type: "monetary",
      donation_amount: "",
      donation_currency: "ILS",
      donation_date: new Date().toISOString().split('T')[0],
      donation_channel: "",
      preferred_language: "he",
      preferred_contact: "email",
      consent_updates: false,
      notes: "",
      source_of_connection: "",
      campaign_name: "",
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">טוען...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5" dir="rtl">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              ניהול תורמים
            </h1>
            <p className="text-muted-foreground mt-2">Walk of Life Foundation - מערכת CRM לניהול תורמים</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="ml-2 h-4 w-4" />
            התנתק
          </Button>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          <Link to="/admin/ambulance">
            <Button variant="outline" className="w-full">
              <Ambulance className="ml-2 h-4 w-4" />
              אמבולנס
            </Button>
          </Link>
          <Link to="/admin/volunteers">
            <Button variant="outline" className="w-full">
              <Users className="ml-2 h-4 w-4" />
              מתנדבים
            </Button>
          </Link>
          <Link to="/admin/donors">
            <Button variant="default" className="w-full">
              <Heart className="ml-2 h-4 w-4" />
              תורמים
            </Button>
          </Link>
          <Link to="/admin/inkind-donations">
            <Button variant="outline" className="w-full">
              <HandHeart className="ml-2 h-4 w-4" />
              תרומות בעין
            </Button>
          </Link>
          <Link to="/admin/documents">
            <Button variant="outline" className="w-full">
              <FileText className="ml-2 h-4 w-4" />
              מסמכים
            </Button>
          </Link>
          <Link to="/admin/moments">
            <Button variant="outline" className="w-full">
              <Calendar className="ml-2 h-4 w-4" />
              רגעי אור
            </Button>
          </Link>
          <Link to="/admin/newsletters">
            <Button variant="outline" className="w-full">
              <BookOpen className="ml-2 h-4 w-4" />
              ניוזלטרים
            </Button>
          </Link>
          <Link to="/admin/testimonials">
            <Button variant="outline" className="w-full">
              <MessageSquare className="ml-2 h-4 w-4" />
              המלצות
            </Button>
          </Link>
          <Link to="/admin/zapier">
            <Button variant="outline" className="w-full">
              <FileText className="ml-2 h-4 w-4" />
              Zapier
            </Button>
          </Link>
        </div>

        {/* Statistics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4" />
                סך תורמים
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total_donors}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Gift className="h-4 w-4" />
                סך תרומות
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total_donations}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                סכום כולל
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">₪{stats.total_amount.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                ימי הולדת החודש
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.birthdays_this_month}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/10 to-orange-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Heart className="h-4 w-4" />
                תורמים חדשים (30 יום)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.recent_donors}</div>
            </CardContent>
          </Card>
        </div>

        {/* CSV Import */}
        <div className="mb-8">
          <CSVImport
            title="ייבוא תורמים מ-CSV"
            description="ייבא רשימת תורמים מקובץ CSV או Excel"
            expectedColumns={[
              { csvColumn: "full_name", dbColumn: "full_name", required: true },
              { csvColumn: "email", dbColumn: "email", required: true },
              { csvColumn: "mobile_phone", dbColumn: "mobile_phone" },
              { csvColumn: "donation_amount", dbColumn: "donation_amount" },
              { csvColumn: "donation_type", dbColumn: "donation_type" },
              { csvColumn: "donation_date", dbColumn: "donation_date" },
              { csvColumn: "donation_channel", dbColumn: "donation_channel" },
              { csvColumn: "city", dbColumn: "city" },
              { csvColumn: "country", dbColumn: "country" },
              { csvColumn: "campaign_name", dbColumn: "campaign_name" },
            ]}
            onImport={async (data) => {
              let success = 0;
              let failed = 0;
              const errors: string[] = [];

              for (const row of data) {
                if (!row.email || !row.full_name) {
                  failed++;
                  errors.push(`שורה ללא שם או אימייל`);
                  continue;
                }

                const donorData = {
                  full_name: row.full_name,
                  email: row.email,
                  mobile_phone: row.mobile_phone || null,
                  donation_amount: row.donation_amount ? parseFloat(row.donation_amount) : null,
                  donation_type: row.donation_type || 'monetary',
                  donation_date: row.donation_date || new Date().toISOString().split('T')[0],
                  donation_channel: row.donation_channel || 'csv_import',
                  city: row.city || null,
                  country: row.country || 'Israel',
                  campaign_name: row.campaign_name || null,
                  lifetime_donations: row.donation_amount ? parseFloat(row.donation_amount) : 0,
                  donation_count: 1,
                };

                const { error } = await supabase
                  .from("donors")
                  .insert(donorData);

                if (error) {
                  failed++;
                  errors.push(`${row.email}: ${error.message}`);
                } else {
                  success++;
                }
              }

              fetchDonors();
              fetchStats();
              return { success, failed, errors };
            }}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4 mb-6">
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Users className="h-4 w-4" />
            {showForm ? "ביטול" : "הוסף תורם חדש"}
          </Button>
          <Button onClick={exportToCSV} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            ייצוא לאקסל
          </Button>
          <Input
            placeholder="חיפוש תורם..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{selectedDonor ? "עריכת תורם" : "הוספת תורם חדש"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="full_name">שם מלא *</Label>
                    <Input
                      id="full_name"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">אימייל *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="mobile_phone">טלפון נייד</Label>
                    <Input
                      id="mobile_phone"
                      value={formData.mobile_phone}
                      onChange={(e) => setFormData({ ...formData, mobile_phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="date_of_birth">תאריך לידה</Label>
                    <Input
                      id="date_of_birth"
                      type="date"
                      value={formData.date_of_birth}
                      onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="donation_type">סוג תרומה *</Label>
                    <Select value={formData.donation_type} onValueChange={(value) => setFormData({ ...formData, donation_type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monetary">כספית</SelectItem>
                        <SelectItem value="in-kind">בעין</SelectItem>
                        <SelectItem value="recurring">חוזרת</SelectItem>
                        <SelectItem value="memorial">לזכר</SelectItem>
                        <SelectItem value="anonymous">אנונימית</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="donation_amount">סכום תרומה</Label>
                    <Input
                      id="donation_amount"
                      type="number"
                      value={formData.donation_amount}
                      onChange={(e) => setFormData({ ...formData, donation_amount: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="donation_date">תאריך תרומה</Label>
                    <Input
                      id="donation_date"
                      type="date"
                      value={formData.donation_date}
                      onChange={(e) => setFormData({ ...formData, donation_date: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="donation_channel">ערוץ תרומה</Label>
                    <Select value={formData.donation_channel} onValueChange={(value) => setFormData({ ...formData, donation_channel: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="בחר ערוץ" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="israelgives">IsraelGives</SelectItem>
                        <SelectItem value="paybox">PayBox</SelectItem>
                        <SelectItem value="bit">Bit</SelectItem>
                        <SelectItem value="bank">העברה בנקאית</SelectItem>
                        <SelectItem value="check">צ'ק</SelectItem>
                        <SelectItem value="cash">מזומן</SelectItem>
                        <SelectItem value="other">אחר</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="preferred_language">שפה מועדפת</Label>
                    <Select value={formData.preferred_language} onValueChange={(value) => setFormData({ ...formData, preferred_language: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="he">עברית</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="ru">Русский</SelectItem>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="am">አማርኛ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="city">עיר</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="campaign_name">שם קמפיין</Label>
                    <Input
                      id="campaign_name"
                      value={formData.campaign_name}
                      onChange={(e) => setFormData({ ...formData, campaign_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="source_of_connection">מקור ההכרות</Label>
                    <Input
                      id="source_of_connection"
                      value={formData.source_of_connection}
                      onChange={(e) => setFormData({ ...formData, source_of_connection: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">הערות</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="consent_updates"
                    checked={formData.consent_updates}
                    onCheckedChange={(checked) => setFormData({ ...formData, consent_updates: checked as boolean })}
                  />
                  <Label htmlFor="consent_updates">הסכמה לקבלת עדכונים ודיוורים</Label>
                </div>

                <div className="flex gap-2">
                  <Button type="submit">שמור</Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    ביטול
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Donors Table */}
        <Card>
          <CardHeader>
            <CardTitle>רשימת תורמים ({filteredDonors.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>שם מלא</TableHead>
                    <TableHead>אימייל</TableHead>
                    <TableHead>טלפון</TableHead>
                    <TableHead>סוג תרומה</TableHead>
                    <TableHead>סכום</TableHead>
                    <TableHead>תאריך</TableHead>
                    <TableHead>ערוץ</TableHead>
                    <TableHead>תודה נשלחה</TableHead>
                    <TableHead>פעולות</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDonors.map((donor) => (
                    <TableRow key={donor.id}>
                      <TableCell className="font-medium">{donor.full_name}</TableCell>
                      <TableCell>{donor.email}</TableCell>
                      <TableCell>{donor.mobile_phone || "-"}</TableCell>
                      <TableCell>{donor.donation_type}</TableCell>
                      <TableCell>
                        {donor.donation_amount ? `₪${donor.donation_amount.toLocaleString()}` : "-"}
                      </TableCell>
                      <TableCell>{new Date(donor.donation_date).toLocaleDateString('he-IL')}</TableCell>
                      <TableCell>{donor.donation_channel || "-"}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-xs ${donor.thank_you_sent ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {donor.thank_you_sent ? "✓" : "✗"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleEdit(donor)}>
                            ערוך
                          </Button>
                          {!donor.thank_you_sent && (
                            <Button size="sm" variant="outline" onClick={() => sendThankYou(donor.id)}>
                              <Mail className="h-4 w-4" />
                            </Button>
                          )}
                          <Button size="sm" variant="destructive" onClick={() => handleDelete(donor.id)}>
                            מחק
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}