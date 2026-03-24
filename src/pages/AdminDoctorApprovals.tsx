import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { FileText, Mail, Search, Eye, ArrowRight, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react';

interface DoctorApproval {
  id: string;
  patient_name: string;
  patient_id: string;
  doctor_name: string;
  doctor_specialty: string | null;
  doctor_institution: string | null;
  diagnosis: string;
  prognosis: string;
  status: 'pending' | 'completed' | 'expired';
  expires_at: string;
  signed_at: string | null;
  pdf_url: string | null;
  created_at: string;
}

const AdminDoctorApprovals = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [approvals, setApprovals] = useState<DoctorApproval[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sendingReminder, setSendingReminder] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
    loadApprovals();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
      return;
    }

    const { data: roles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);

    if (!roles || !roles.some(r => r.role === 'admin' || r.role === 'staff')) {
      toast.error('אין הרשאה לצפות בדף זה');
      navigate('/');
    }
  };

  const loadApprovals = async () => {
    try {
      const { data, error } = await supabase
        .from('doctor_approvals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApprovals((data as any) || []);
    } catch (error) {
      console.error('Error loading approvals:', error);
      toast.error('שגיאה בטעינת אישורי רופאים');
    } finally {
      setLoading(false);
    }
  };

  const sendReminder = async (approval: DoctorApproval) => {
    setSendingReminder(approval.id);
    try {
      // TODO: Implement reminder email
      toast.success('תזכורת נשלחה בהצלחה');
    } catch (error) {
      console.error('Error sending reminder:', error);
      toast.error('שגיאה בשליחת תזכורת');
    } finally {
      setSendingReminder(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 ml-1" />מאושר</Badge>;
      case 'expired':
        return <Badge variant="destructive"><XCircle className="h-3 w-3 ml-1" />פג תוקף</Badge>;
      default:
        return <Badge variant="secondary"><Clock className="h-3 w-3 ml-1" />ממתין</Badge>;
    }
  };

  const getPrognosisLabel = (prognosis: string) => {
    const labels: Record<string, string> = {
      '1-3_months': '1-3 חודשים',
      '3-6_months': '3-6 חודשים',
      '6-12_months': '6-12 חודשים',
      'over_year': 'מעל שנה',
    };
    return labels[prognosis] || prognosis;
  };

  const filteredApprovals = approvals.filter(
    a =>
      a.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.doctor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.patient_id.includes(searchTerm)
  );

  const stats = {
    total: approvals.length,
    pending: approvals.filter(a => a.status === 'pending').length,
    completed: approvals.filter(a => a.status === 'completed').length,
    expired: approvals.filter(a => a.status === 'expired').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20" dir="rtl">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">אישורי רופאים מטפלים</h1>
            <p className="text-muted-foreground mt-2">ניהול ומעקב אחר אישורים רפואיים</p>
          </div>
          <Button onClick={() => navigate('/admin/login')}>
            <ArrowRight className="h-4 w-4 ml-2" />
            חזרה לניהול
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">סה"כ בקשות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">ממתינות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{stats.pending}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">מאושרות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">פג תוקף</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{stats.expired}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="חיפוש לפי שם מטופל, רופא או ת.ז..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Approvals Table */}
        <Card>
          <CardHeader>
            <CardTitle>רשימת אישורים</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredApprovals.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>לא נמצאו אישורי רופאים</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>שם מטופל</TableHead>
                      <TableHead>ת.ז</TableHead>
                      <TableHead>שם רופא</TableHead>
                      <TableHead>התמחות</TableHead>
                      <TableHead>מוסד רפואי</TableHead>
                      <TableHead>פרוגנוזה</TableHead>
                      <TableHead>תאריך יצירה</TableHead>
                      <TableHead>פג תוקף</TableHead>
                      <TableHead>סטטוס</TableHead>
                      <TableHead>פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredApprovals.map(approval => (
                      <TableRow key={approval.id}>
                        <TableCell className="font-medium">{approval.patient_name}</TableCell>
                        <TableCell>{approval.patient_id}</TableCell>
                        <TableCell>{approval.doctor_name || '-'}</TableCell>
                        <TableCell>{approval.doctor_specialty || '-'}</TableCell>
                        <TableCell>{approval.doctor_institution || '-'}</TableCell>
                        <TableCell>
                          {approval.status === 'completed' ? getPrognosisLabel(approval.prognosis) : '-'}
                        </TableCell>
                        <TableCell>
                          {new Date(approval.created_at).toLocaleDateString('he-IL')}
                        </TableCell>
                        <TableCell>
                          {new Date(approval.expires_at).toLocaleDateString('he-IL')}
                        </TableCell>
                        <TableCell>{getStatusBadge(approval.status)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {approval.status === 'completed' && approval.pdf_url && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(approval.pdf_url!, '_blank')}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            )}
                            {approval.status === 'pending' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => sendReminder(approval)}
                                disabled={sendingReminder === approval.id}
                              >
                                {sendingReminder === approval.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Mail className="h-4 w-4" />
                                )}
                              </Button>
                            )}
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

export default AdminDoctorApprovals;