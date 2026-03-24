import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  ArrowLeft, Download, FileSpreadsheet, Heart, Ambulance, Calendar,
  Users, MessageSquare, HandHeart, Star, ClipboardList
} from 'lucide-react';
import logoMain from '@/assets/logo-main.png';
import * as XLSX from 'xlsx';

type ReportType = 'wishes' | 'ambulance' | 'events' | 'donors' | 'volunteers' | 'family_feedback' | 'institutional_feedback' | 'in_kind' | 'tasks';

interface ReportConfig {
  key: ReportType;
  label: string;
  icon: React.ReactNode;
  description: string;
  table: string;
  columns: { key: string; label: string }[];
}

const REPORTS: ReportConfig[] = [
  {
    key: 'wishes', label: 'משאלות', icon: <Star className="h-5 w-5" />,
    description: 'כל המשאלות שהוגשו', table: 'wish_applications',
    columns: [
      { key: 'patient_name', label: 'שם מטופל' }, { key: 'status', label: 'סטטוס' },
      { key: 'wish_description', label: 'תיאור משאלה' }, { key: 'created_at', label: 'תאריך יצירה' },
      { key: 'submitter_type', label: 'סוג מגיש' },
    ],
  },
  {
    key: 'ambulance', label: 'הסעות אמבולנס', icon: <Ambulance className="h-5 w-5" />,
    description: 'בקשות הסעה', table: 'ambulance_requests',
    columns: [
      { key: 'patient_name', label: 'שם מטופל' }, { key: 'trip_date', label: 'תאריך נסיעה' },
      { key: 'pickup_address', label: 'כתובת איסוף' }, { key: 'destination_address', label: 'יעד' },
      { key: 'status', label: 'סטטוס' }, { key: 'contact_person_name', label: 'איש קשר' },
      { key: 'contact_person_phone', label: 'טלפון' },
    ],
  },
  {
    key: 'events', label: 'אירועים', icon: <Calendar className="h-5 w-5" />,
    description: 'אירועים ופעילויות', table: 'events',
    columns: [
      { key: 'event_type', label: 'סוג אירוע' }, { key: 'requested_date', label: 'תאריך' },
      { key: 'city', label: 'עיר' }, { key: 'status', label: 'סטטוס' },
      { key: 'event_description', label: 'תיאור' }, { key: 'region', label: 'אזור' },
    ],
  },
  {
    key: 'donors', label: 'תורמים', icon: <Heart className="h-5 w-5" />,
    description: 'רשימת תורמים ותרומות', table: 'donors',
    columns: [
      { key: 'full_name', label: 'שם מלא' }, { key: 'email', label: 'אימייל' },
      { key: 'donation_type', label: 'סוג תרומה' }, { key: 'donation_amount', label: 'סכום' },
      { key: 'donation_date', label: 'תאריך תרומה' }, { key: 'campaign_name', label: 'קמפיין' },
      { key: 'thank_you_sent', label: 'תודה נשלחה' },
    ],
  },
  {
    key: 'volunteers', label: 'מתנדבים', icon: <Users className="h-5 w-5" />,
    description: 'מתנדבי העמותה', table: 'volunteer_specialists',
    columns: [
      { key: 'full_name', label: 'שם מלא' }, { key: 'email', label: 'אימייל' },
      { key: 'phone', label: 'טלפון' }, { key: 'specialization', label: 'התמחות' },
      { key: 'region', label: 'אזור' }, { key: 'is_active', label: 'פעיל' },
    ],
  },
  {
    key: 'family_feedback', label: 'משוב משפחות', icon: <MessageSquare className="h-5 w-5" />,
    description: 'משובי משפחות מטופלים', table: 'family_feedback_surveys',
    columns: [
      { key: 'contact_name', label: 'שם' }, { key: 'overall_satisfaction', label: 'שביעות רצון' },
      { key: 'service_quality', label: 'איכות שירות' }, { key: 'would_recommend', label: 'ימליץ' },
      { key: 'what_went_well', label: 'מה היה טוב' }, { key: 'status', label: 'סטטוס' },
      { key: 'completed_at', label: 'תאריך השלמה' },
    ],
  },
  {
    key: 'institutional_feedback', label: 'משוב מוסדות', icon: <ClipboardList className="h-5 w-5" />,
    description: 'משובי מוסדות רפואיים', table: 'institutional_feedback',
    columns: [
      { key: 'institution_type', label: 'סוג מוסד' }, { key: 'institution_name', label: 'שם מוסד' },
      { key: 'respondent_name', label: 'שם משיב' }, { key: 'clarity_rating', label: 'דירוג בהירות' },
      { key: 'conduct_rating', label: 'דירוג התנהלות' }, { key: 'created_at', label: 'תאריך' },
    ],
  },
  {
    key: 'in_kind', label: 'תרומות בעין', icon: <HandHeart className="h-5 w-5" />,
    description: 'תרומות שירותים ומוצרים', table: 'in_kind_donations',
    columns: [
      { key: 'first_name', label: 'שם פרטי' }, { key: 'last_name', label: 'שם משפחה' },
      { key: 'email', label: 'אימייל' }, { key: 'phone', label: 'טלפון' },
      { key: 'donation_description', label: 'תיאור תרומה' }, { key: 'status', label: 'סטטוס' },
      { key: 'created_at', label: 'תאריך' },
    ],
  },
  {
    key: 'tasks', label: 'משימות צוות', icon: <ClipboardList className="h-5 w-5" />,
    description: 'משימות הצוות', table: 'staff_tasks',
    columns: [
      { key: 'title', label: 'כותרת' }, { key: 'status', label: 'סטטוס' },
      { key: 'priority', label: 'עדיפות' }, { key: 'assigned_to_name', label: 'אחראי' },
      { key: 'due_date', label: 'תאריך יעד' }, { key: 'category', label: 'קטגוריה' },
      { key: 'created_at', label: 'תאריך יצירה' },
    ],
  },
];

const StaffReports = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState<string | null>(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    checkAuthAndLoadCounts();
  }, []);

  const checkAuthAndLoadCounts = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { navigate('/staff/login'); return; }

    // Load counts for all report types
    const results = await Promise.all(
      REPORTS.map(async (r) => {
        const { count } = await supabase.from(r.table as any).select('*', { count: 'exact', head: true });
        return { key: r.key, count: count || 0 };
      })
    );
    const countsMap: Record<string, number> = {};
    results.forEach(r => { countsMap[r.key] = r.count; });
    setCounts(countsMap);
    setLoading(false);
  };

  const exportToExcel = async (report: ReportConfig) => {
    setExporting(report.key);
    try {
      let query = supabase.from(report.table as any).select('*').order('created_at', { ascending: false });

      // Apply date filters based on the table's date field
      const dateField = report.table === 'ambulance_requests' ? 'trip_date'
        : report.table === 'events' ? 'requested_date'
        : report.table === 'donors' ? 'donation_date'
        : 'created_at';

      if (dateFrom) query = query.gte(dateField, dateFrom);
      if (dateTo) query = query.lte(dateField, dateTo + 'T23:59:59');

      const { data, error } = await query;
      if (error) throw error;
      if (!data || data.length === 0) {
        toast.error('אין נתונים לייצוא בתקופה שנבחרה');
        setExporting(null);
        return;
      }

      // Map data to Hebrew column headers
      const mappedData = data.map((row: any) => {
        const mapped: Record<string, any> = {};
        report.columns.forEach(col => {
          let val = row[col.key];
          if (val === true) val = 'כן';
          if (val === false) val = 'לא';
          if (val === null || val === undefined) val = '';
          if (col.key.includes('date') || col.key.includes('_at')) {
            val = val ? new Date(val).toLocaleDateString('he-IL') : '';
          }
          mapped[col.label] = val;
        });
        return mapped;
      });

      const ws = XLSX.utils.json_to_sheet(mappedData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, report.label);

      // Auto-width columns
      const colWidths = report.columns.map(col => ({
        wch: Math.max(col.label.length * 2, 15)
      }));
      ws['!cols'] = colWidths;

      const fileName = `${report.label}_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      toast.success(`דוח ${report.label} יוצא בהצלחה (${data.length} שורות)`);
    } catch (err) {
      toast.error('שגיאה בייצוא הדוח');
      console.error(err);
    }
    setExporting(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="rtl">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoMain} alt="משעול החיים" className="h-12" />
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-6 w-6 text-foreground" />
              <h1 className="text-xl font-bold text-foreground">דוחות וייצוא נתונים</h1>
            </div>
          </div>
          <Button variant="ghost" onClick={() => navigate('/staff/portal')}>
            <ArrowLeft className="h-4 w-4 ml-2" />
            חזרה לפורטל
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Date Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-wrap items-end gap-4">
              <div>
                <Label>מתאריך</Label>
                <Input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="w-44" />
              </div>
              <div>
                <Label>עד תאריך</Label>
                <Input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="w-44" />
              </div>
              {(dateFrom || dateTo) && (
                <Button variant="outline" size="sm" onClick={() => { setDateFrom(''); setDateTo(''); }}>
                  נקה סינון
                </Button>
              )}
              <p className="text-sm text-muted-foreground">
                {dateFrom || dateTo ? 'הדוחות יסוננו לפי תאריכים שנבחרו' : 'ללא סינון - כל הנתונים ייוצאו'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Reports Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REPORTS.map(report => (
            <Card key={report.key} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {report.icon}
                    <CardTitle className="text-base">{report.label}</CardTitle>
                  </div>
                  <Badge variant="secondary">{counts[report.key] || 0}</Badge>
                </div>
                <CardDescription className="text-xs">{report.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-xs text-muted-foreground mb-3">
                  עמודות: {report.columns.map(c => c.label).join(', ')}
                </div>
                <Button
                  className="w-full gap-2"
                  size="sm"
                  onClick={() => exportToExcel(report)}
                  disabled={exporting === report.key || (counts[report.key] || 0) === 0}
                >
                  {exporting === report.key ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  {exporting === report.key ? 'מייצא...' : 'ייצא ל-Excel'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StaffReports;
