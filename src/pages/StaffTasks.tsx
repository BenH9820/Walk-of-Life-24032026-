import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import {
  Plus, CheckCircle2, Clock, AlertTriangle, CircleDot,
  ArrowLeft, Trash2, Edit, Filter, Calendar
} from 'lucide-react';
import logoMain from '@/assets/logo-main.png';

interface Task {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  assigned_to: string | null;
  assigned_to_name: string | null;
  created_by: string | null;
  created_by_name: string | null;
  due_date: string | null;
  related_patient_name: string | null;
  category: string;
  notes: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

const STATUS_MAP: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'ממתין', color: 'bg-yellow-100 text-yellow-800', icon: <Clock className="h-4 w-4" /> },
  in_progress: { label: 'בביצוע', color: 'bg-blue-100 text-blue-800', icon: <CircleDot className="h-4 w-4" /> },
  completed: { label: 'הושלם', color: 'bg-green-100 text-green-800', icon: <CheckCircle2 className="h-4 w-4" /> },
  cancelled: { label: 'בוטל', color: 'bg-gray-100 text-gray-800', icon: <AlertTriangle className="h-4 w-4" /> },
};

const PRIORITY_MAP: Record<string, { label: string; color: string }> = {
  low: { label: 'נמוך', color: 'bg-slate-100 text-slate-700' },
  medium: { label: 'בינוני', color: 'bg-blue-100 text-blue-700' },
  high: { label: 'גבוה', color: 'bg-orange-100 text-orange-700' },
  urgent: { label: 'דחוף', color: 'bg-red-100 text-red-700' },
};

const CATEGORY_MAP: Record<string, string> = {
  general: 'כללי',
  wish: 'משאלה',
  ambulance: 'אמבולנס',
  event: 'אירוע',
  feedback: 'משוב',
  volunteer: 'מתנדבים',
  admin: 'ניהול',
};

const emptyForm = {
  title: '',
  description: '',
  priority: 'medium',
  category: 'general',
  assigned_to_name: '',
  due_date: '',
  related_patient_name: '',
  notes: '',
};

const StaffTasks = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  const checkAuthAndLoad = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/staff/login');
      return;
    }
    setUser(session.user);
    await loadTasks();
  };

  const loadTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('staff_tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('שגיאה בטעינת משימות');
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      toast.error('נא להזין כותרת למשימה');
      return;
    }

    const taskData = {
      title: form.title,
      description: form.description || null,
      priority: form.priority,
      category: form.category,
      assigned_to_name: form.assigned_to_name || null,
      due_date: form.due_date || null,
      related_patient_name: form.related_patient_name || null,
      notes: form.notes || null,
    };

    if (editingTask) {
      const { error } = await supabase
        .from('staff_tasks')
        .update(taskData)
        .eq('id', editingTask.id);
      if (error) {
        toast.error('שגיאה בעדכון משימה');
      } else {
        toast.success('משימה עודכנה בהצלחה');
      }
    } else {
      const { error } = await supabase
        .from('staff_tasks')
        .insert({
          ...taskData,
          created_by: user?.id,
          created_by_name: user?.email,
        });
      if (error) {
        toast.error('שגיאה ביצירת משימה');
      } else {
        toast.success('משימה נוצרה בהצלחה');
      }
    }

    setDialogOpen(false);
    setEditingTask(null);
    setForm(emptyForm);
    await loadTasks();
  };

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    const updateData: any = { status: newStatus };
    if (newStatus === 'completed') updateData.completed_at = new Date().toISOString();
    if (newStatus !== 'completed') updateData.completed_at = null;

    const { error } = await supabase
      .from('staff_tasks')
      .update(updateData)
      .eq('id', taskId);

    if (error) {
      toast.error('שגיאה בעדכון סטטוס');
    } else {
      toast.success('סטטוס עודכן');
      await loadTasks();
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!confirm('האם למחוק משימה זו?')) return;
    const { error } = await supabase.from('staff_tasks').delete().eq('id', taskId);
    if (error) {
      toast.error('שגיאה במחיקת משימה');
    } else {
      toast.success('משימה נמחקה');
      await loadTasks();
    }
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      category: task.category,
      assigned_to_name: task.assigned_to_name || '',
      due_date: task.due_date || '',
      related_patient_name: task.related_patient_name || '',
      notes: task.notes || '',
    });
    setDialogOpen(true);
  };

  const filteredTasks = tasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
    if (search && !t.title.includes(search) && !t.description?.includes(search) && !t.assigned_to_name?.includes(search)) return false;
    return true;
  });

  const counts = {
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    total: tasks.length,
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
            <h1 className="text-xl font-bold text-foreground">ניהול משימות צוות</h1>
          </div>
          <Button variant="ghost" onClick={() => navigate('/staff/portal')}>
            <ArrowLeft className="h-4 w-4 ml-2" />
            חזרה לפורטל
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="text-center">
            <CardContent className="pt-4 pb-3">
              <p className="text-2xl font-bold text-foreground">{counts.total}</p>
              <p className="text-sm text-muted-foreground">סה"כ משימות</p>
            </CardContent>
          </Card>
          <Card className="text-center border-yellow-200">
            <CardContent className="pt-4 pb-3">
              <p className="text-2xl font-bold text-yellow-600">{counts.pending}</p>
              <p className="text-sm text-muted-foreground">ממתינות</p>
            </CardContent>
          </Card>
          <Card className="text-center border-blue-200">
            <CardContent className="pt-4 pb-3">
              <p className="text-2xl font-bold text-blue-600">{counts.in_progress}</p>
              <p className="text-sm text-muted-foreground">בביצוע</p>
            </CardContent>
          </Card>
          <Card className="text-center border-green-200">
            <CardContent className="pt-4 pb-3">
              <p className="text-2xl font-bold text-green-600">{counts.completed}</p>
              <p className="text-sm text-muted-foreground">הושלמו</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Dialog open={dialogOpen} onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) { setEditingTask(null); setForm(emptyForm); }
          }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                משימה חדשה
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg" dir="rtl">
              <DialogHeader>
                <DialogTitle>{editingTask ? 'עריכת משימה' : 'משימה חדשה'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>כותרת *</Label>
                  <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="כותרת המשימה" />
                </div>
                <div>
                  <Label>תיאור</Label>
                  <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="תיאור המשימה" rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>עדיפות</Label>
                    <Select value={form.priority} onValueChange={v => setForm({...form, priority: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(PRIORITY_MAP).map(([k, v]) => (
                          <SelectItem key={k} value={k}>{v.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>קטגוריה</Label>
                    <Select value={form.category} onValueChange={v => setForm({...form, category: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(CATEGORY_MAP).map(([k, v]) => (
                          <SelectItem key={k} value={k}>{v}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>אחראי</Label>
                    <Input value={form.assigned_to_name} onChange={e => setForm({...form, assigned_to_name: e.target.value})} placeholder="שם האחראי" />
                  </div>
                  <div>
                    <Label>תאריך יעד</Label>
                    <Input type="date" value={form.due_date} onChange={e => setForm({...form, due_date: e.target.value})} />
                  </div>
                </div>
                <div>
                  <Label>מטופל קשור</Label>
                  <Input value={form.related_patient_name} onChange={e => setForm({...form, related_patient_name: e.target.value})} placeholder="שם המטופל (אופציונלי)" />
                </div>
                <div>
                  <Label>הערות</Label>
                  <Textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="הערות נוספות" rows={2} />
                </div>
                <Button onClick={handleSubmit} className="w-full">
                  {editingTask ? 'עדכן משימה' : 'צור משימה'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Input
            placeholder="חיפוש משימות..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-36">
              <Filter className="h-4 w-4 ml-1" />
              <SelectValue placeholder="סטטוס" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">כל הסטטוסים</SelectItem>
              {Object.entries(STATUS_MAP).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-36">
              <SelectValue placeholder="עדיפות" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">כל העדיפויות</SelectItem>
              {Object.entries(PRIORITY_MAP).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <p className="text-lg">אין משימות להצגה</p>
              <p className="text-sm mt-1">צור משימה חדשה כדי להתחיל</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map(task => {
              const status = STATUS_MAP[task.status] || STATUS_MAP.pending;
              const priority = PRIORITY_MAP[task.priority] || PRIORITY_MAP.medium;
              const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'completed' && task.status !== 'cancelled';

              return (
                <Card key={task.id} className={`hover:shadow-md transition-shadow ${isOverdue ? 'border-red-300' : ''}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className={`font-semibold ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                            {task.title}
                          </h3>
                          <Badge variant="outline" className={status.color}>
                            <span className="flex items-center gap-1">{status.icon} {status.label}</span>
                          </Badge>
                          <Badge variant="outline" className={priority.color}>{priority.label}</Badge>
                          <Badge variant="outline">{CATEGORY_MAP[task.category] || task.category}</Badge>
                          {isOverdue && <Badge variant="destructive">באיחור</Badge>}
                        </div>
                        {task.description && <p className="text-sm text-muted-foreground mt-1">{task.description}</p>}
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
                          {task.assigned_to_name && <span>👤 {task.assigned_to_name}</span>}
                          {task.due_date && (
                            <span className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 font-medium' : ''}`}>
                              <Calendar className="h-3 w-3" />
                              {new Date(task.due_date).toLocaleDateString('he-IL')}
                            </span>
                          )}
                          {task.related_patient_name && <span>🏥 {task.related_patient_name}</span>}
                          {task.created_by_name && <span>יוצר: {task.created_by_name}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <Select value={task.status} onValueChange={v => handleStatusChange(task.id, v)}>
                          <SelectTrigger className="w-28 h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(STATUS_MAP).map(([k, v]) => (
                              <SelectItem key={k} value={k}>{v.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(task)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDelete(task.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default StaffTasks;
