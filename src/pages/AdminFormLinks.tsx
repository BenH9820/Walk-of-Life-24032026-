import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Link2, Copy, MessageCircle, FileText, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { AdminNavigation } from '@/components/AdminNavigation';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import { he } from 'date-fns/locale';

interface FormLink {
  id: string;
  form_type: string;
  patient_name: string;
  patient_id: string | null;
  access_token: string;
  target_audience: string;
  expires_at: string;
  created_at: string;
  used_at: string | null;
  status: string;
}

const FORM_TYPES = [
  { value: 'patient_consent', label: 'טופס הסכמת מטופל', audience: 'patient' },
  { value: 'doctor_approval', label: 'טופס אישור רופא', audience: 'doctor' },
  { value: 'wish_application', label: 'שאלון משאלת מטופל', audience: 'staff' },
  { value: 'family_feedback', label: 'שאלון משוב משפחה', audience: 'family' },
];

const TARGET_AUDIENCES = [
  { value: 'staff', label: 'אנשי צוות (אחיות, עו"ס)' },
  { value: 'doctor', label: 'רופא מטפל' },
  { value: 'patient', label: 'מטופל' },
  { value: 'family', label: 'משפחה' },
];

const AdminFormLinks = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [links, setLinks] = useState<FormLink[]>([]);
  const [formData, setFormData] = useState({
    form_type: '',
    patient_name: '',
    patient_id: '',
    target_audience: '',
  });

  useEffect(() => {
    checkAuth();
    loadLinks();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/admin/login');
      return;
    }
  };

  const loadLinks = async () => {
    try {
      const { data, error } = await supabase
        .from('form_links')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLinks(data || []);
    } catch (error: any) {
      console.error('Error loading links:', error);
      toast.error('שגיאה בטעינת הקישורים');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLink = async () => {
    if (!formData.form_type || !formData.patient_name || !formData.target_audience) {
      toast.error('אנא מלא את כל השדות הנדרשים');
      return;
    }

    setCreating(true);

    try {
      const { data, error } = await supabase
        .from('form_links')
        .insert({
          form_type: formData.form_type,
          patient_name: formData.patient_name,
          patient_id: formData.patient_id || null,
          target_audience: formData.target_audience,
        })
        .select()
        .single();

      if (error) throw error;

      toast.success('קישור נוצר בהצלחה!');
      setFormData({ form_type: '', patient_name: '', patient_id: '', target_audience: '' });
      loadLinks();
    } catch (error: any) {
      console.error('Error creating link:', error);
      toast.error('שגיאה ביצירת הקישור');
    } finally {
      setCreating(false);
    }
  };

  const getFormUrl = (link: FormLink) => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/form/${link.form_type}/${link.access_token}`;
  };

  const copyLink = (link: FormLink) => {
    const url = getFormUrl(link);
    navigator.clipboard.writeText(url);
    toast.success('הקישור הועתק!');
  };

  const sendViaWhatsApp = (link: FormLink) => {
    const url = getFormUrl(link);
    const formTypeLabel = FORM_TYPES.find(f => f.value === link.form_type)?.label || link.form_type;
    const message = `שלום, מצורף קישור ל${formTypeLabel} עבור ${link.patient_name}:\n${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const deleteLink = async (id: string) => {
    try {
      const { error } = await supabase
        .from('form_links')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('הקישור נמחק');
      loadLinks();
    } catch (error: any) {
      console.error('Error deleting link:', error);
      toast.error('שגיאה במחיקת הקישור');
    }
  };

  const getStatusBadge = (link: FormLink) => {
    if (link.used_at) {
      return <Badge variant="default" className="bg-green-500"><CheckCircle className="h-3 w-3 ml-1" />הושלם</Badge>;
    }
    if (new Date(link.expires_at) < new Date()) {
      return <Badge variant="destructive"><Clock className="h-3 w-3 ml-1" />פג תוקף</Badge>;
    }
    return <Badge variant="secondary"><Clock className="h-3 w-3 ml-1" />ממתין</Badge>;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4" dir="rtl">
      <div className="container max-w-6xl mx-auto space-y-8">
        <AdminNavigation />

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Link2 className="h-6 w-6 text-primary" />
              יצירת קישור ישיר לטופס
            </CardTitle>
            <CardDescription>
              צור קישור שניתן לשלוח לאנשי צוות, רופאים או משפחות כדי למלא טפסים ישירות
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <Label>סוג טופס *</Label>
                <Select
                  value={formData.form_type}
                  onValueChange={(v) => {
                    const formType = FORM_TYPES.find(f => f.value === v);
                    setFormData({ 
                      ...formData, 
                      form_type: v,
                      target_audience: formType?.audience || ''
                    });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="בחר סוג טופס" />
                  </SelectTrigger>
                  <SelectContent>
                    {FORM_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>שם המטופל *</Label>
                <Input
                  value={formData.patient_name}
                  onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                  placeholder="שם מלא"
                />
              </div>

              <div className="space-y-2">
                <Label>תעודת זהות</Label>
                <Input
                  value={formData.patient_id}
                  onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}
                  placeholder="מספר ת.ז. (אופציונלי)"
                />
              </div>

              <div className="space-y-2">
                <Label>קהל יעד *</Label>
                <Select
                  value={formData.target_audience}
                  onValueChange={(v) => setFormData({ ...formData, target_audience: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="בחר קהל יעד" />
                  </SelectTrigger>
                  <SelectContent>
                    {TARGET_AUDIENCES.map((audience) => (
                      <SelectItem key={audience.value} value={audience.value}>
                        {audience.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button onClick={handleCreateLink} disabled={creating} className="mt-4">
              {creating ? 'יוצר...' : 'צור קישור'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>קישורים שנוצרו</CardTitle>
            <CardDescription>
              רשימת כל הקישורים שנוצרו - ניתן להעתיק או לשלוח בוואטסאפ
            </CardDescription>
          </CardHeader>
          <CardContent>
            {links.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                עדיין לא נוצרו קישורים
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>סוג טופס</TableHead>
                      <TableHead>שם מטופל</TableHead>
                      <TableHead>קהל יעד</TableHead>
                      <TableHead>תאריך יצירה</TableHead>
                      <TableHead>סטטוס</TableHead>
                      <TableHead>פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {links.map((link) => (
                      <TableRow key={link.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            {FORM_TYPES.find(f => f.value === link.form_type)?.label || link.form_type}
                          </div>
                        </TableCell>
                        <TableCell>{link.patient_name}</TableCell>
                        <TableCell>
                          {TARGET_AUDIENCES.find(a => a.value === link.target_audience)?.label || link.target_audience}
                        </TableCell>
                        <TableCell>
                          {format(new Date(link.created_at), 'dd/MM/yyyy HH:mm', { locale: he })}
                        </TableCell>
                        <TableCell>{getStatusBadge(link)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyLink(link)}
                              title="העתק קישור"
                            >
                              <Copy className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => sendViaWhatsApp(link)}
                              className="bg-green-50 hover:bg-green-100 text-green-600"
                              title="שלח בוואטסאפ"
                            >
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteLink(link.id)}
                              className="text-destructive hover:bg-destructive/10"
                              title="מחק"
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
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminFormLinks;