import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import {
  Bell, ArrowLeft, Plus, CheckCheck, Trash2, Info, AlertTriangle,
  AlertCircle, CheckCircle2, ClipboardList, Heart, Ambulance, MessageSquare,
  Eye
} from 'lucide-react';
import logoMain from '@/assets/logo-main.png';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  recipient_id: string | null;
  is_broadcast: boolean;
  is_read: boolean;
  read_at: string | null;
  link_url: string | null;
  created_by: string | null;
  created_by_name: string | null;
  created_at: string;
  expires_at: string | null;
}

const TYPE_CONFIG: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  info: { label: 'מידע', icon: <Info className="h-4 w-4" />, color: 'bg-blue-100 text-blue-700' },
  warning: { label: 'אזהרה', icon: <AlertTriangle className="h-4 w-4" />, color: 'bg-yellow-100 text-yellow-700' },
  urgent: { label: 'דחוף', icon: <AlertCircle className="h-4 w-4" />, color: 'bg-red-100 text-red-700' },
  success: { label: 'הצלחה', icon: <CheckCircle2 className="h-4 w-4" />, color: 'bg-green-100 text-green-700' },
  task: { label: 'משימה', icon: <ClipboardList className="h-4 w-4" />, color: 'bg-purple-100 text-purple-700' },
  wish: { label: 'משאלה', icon: <Heart className="h-4 w-4" />, color: 'bg-pink-100 text-pink-700' },
  ambulance: { label: 'אמבולנס', icon: <Ambulance className="h-4 w-4" />, color: 'bg-orange-100 text-orange-700' },
  feedback: { label: 'משוב', icon: <MessageSquare className="h-4 w-4" />, color: 'bg-teal-100 text-teal-700' },
};

const emptyForm = {
  title: '',
  message: '',
  type: 'info',
  is_broadcast: true,
  link_url: '',
};

const StaffNotifications = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filterType, setFilterType] = useState('all');
  const [filterRead, setFilterRead] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAuthAndLoad();
  }, []);

  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel('staff-notifications')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'staff_notifications' }, (payload) => {
        const newNotif = payload.new as Notification;
        if (newNotif.is_broadcast || newNotif.recipient_id === user.id) {
          setNotifications(prev => [newNotif, ...prev]);
          toast.info(newNotif.title, { description: newNotif.message });
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  const checkAuthAndLoad = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { navigate('/staff/login'); return; }
    setUser(session.user);
    await loadNotifications();
  };

  const loadNotifications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('staff_notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);

    if (error) toast.error('שגיאה בטעינת התראות');
    else setNotifications(data || []);
    setLoading(false);
  };

  const handleSend = async () => {
    if (!form.title.trim() || !form.message.trim()) {
      toast.error('נא למלא כותרת והודעה');
      return;
    }
    const { error } = await supabase.from('staff_notifications').insert({
      title: form.title,
      message: form.message,
      type: form.type,
      is_broadcast: form.is_broadcast,
      link_url: form.link_url || null,
      created_by: user?.id,
      created_by_name: user?.email,
    });
    if (error) toast.error('שגיאה בשליחת התראה');
    else {
      toast.success('התראה נשלחה לצוות');
      setDialogOpen(false);
      setForm(emptyForm);
      await loadNotifications();
    }
  };

  const markAsRead = async (id: string) => {
    await supabase.from('staff_notifications').update({ is_read: true, read_at: new Date().toISOString() }).eq('id', id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true, read_at: new Date().toISOString() } : n));
  };

  const markAllRead = async () => {
    const unreadIds = notifications.filter(n => !n.is_read).map(n => n.id);
    if (!unreadIds.length) return;
    await supabase.from('staff_notifications').update({ is_read: true, read_at: new Date().toISOString() }).in('id', unreadIds);
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true, read_at: new Date().toISOString() })));
    toast.success('כל ההתראות סומנו כנקראו');
  };

  const handleDelete = async (id: string) => {
    await supabase.from('staff_notifications').delete().eq('id', id);
    setNotifications(prev => prev.filter(n => n.id !== id));
    toast.success('התראה נמחקה');
  };

  const filtered = notifications.filter(n => {
    if (filterType !== 'all' && n.type !== filterType) return false;
    if (filterRead === 'unread' && n.is_read) return false;
    if (filterRead === 'read' && !n.is_read) return false;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'עכשיו';
    if (mins < 60) return `לפני ${mins} דק'`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `לפני ${hours} שע'`;
    const days = Math.floor(hours / 24);
    return `לפני ${days} ימים`;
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
              <Bell className="h-6 w-6 text-foreground" />
              <h1 className="text-xl font-bold text-foreground">התראות צוות</h1>
              {unreadCount > 0 && (
                <Badge variant="destructive" className="rounded-full">{unreadCount}</Badge>
              )}
            </div>
          </div>
          <Button variant="ghost" onClick={() => navigate('/staff/portal')}>
            <ArrowLeft className="h-4 w-4 ml-2" />
            חזרה לפורטל
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Actions Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Dialog open={dialogOpen} onOpenChange={o => { setDialogOpen(o); if (!o) setForm(emptyForm); }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                שלח התראה
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md" dir="rtl">
              <DialogHeader>
                <DialogTitle>שליחת התראה לצוות</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>כותרת *</Label>
                  <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="כותרת ההתראה" />
                </div>
                <div>
                  <Label>הודעה *</Label>
                  <Textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="תוכן ההודעה" rows={3} />
                </div>
                <div>
                  <Label>סוג</Label>
                  <Select value={form.type} onValueChange={v => setForm({...form, type: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {Object.entries(TYPE_CONFIG).map(([k, v]) => (
                        <SelectItem key={k} value={k}>
                          <span className="flex items-center gap-2">{v.icon} {v.label}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>קישור (אופציונלי)</Label>
                  <Input value={form.link_url} onChange={e => setForm({...form, link_url: e.target.value})} placeholder="/staff/wishes" dir="ltr" />
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={form.is_broadcast} onCheckedChange={v => setForm({...form, is_broadcast: v})} />
                  <Label>שלח לכל הצוות</Label>
                </div>
                <Button onClick={handleSend} className="w-full">שלח התראה</Button>
              </div>
            </DialogContent>
          </Dialog>

          {unreadCount > 0 && (
            <Button variant="outline" className="gap-2" onClick={markAllRead}>
              <CheckCheck className="h-4 w-4" />
              סמן הכל כנקרא
            </Button>
          )}

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-36"><SelectValue placeholder="סוג" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">כל הסוגים</SelectItem>
              {Object.entries(TYPE_CONFIG).map(([k, v]) => (
                <SelectItem key={k} value={k}>{v.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterRead} onValueChange={setFilterRead}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">הכל</SelectItem>
              <SelectItem value="unread">לא נקראו</SelectItem>
              <SelectItem value="read">נקראו</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notifications List */}
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-lg">אין התראות להצגה</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {filtered.map(notif => {
              const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.info;
              return (
                <Card
                  key={notif.id}
                  className={`transition-all hover:shadow-md cursor-pointer ${!notif.is_read ? 'border-primary/30 bg-primary/5' : 'opacity-80'}`}
                  onClick={() => {
                    if (!notif.is_read) markAsRead(notif.id);
                    if (notif.link_url) navigate(notif.link_url);
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg shrink-0 ${config.color}`}>
                        {config.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className={`font-semibold text-sm ${!notif.is_read ? 'text-foreground' : 'text-muted-foreground'}`}>
                            {notif.title}
                          </h3>
                          <Badge variant="outline" className={`text-xs ${config.color}`}>{config.label}</Badge>
                          {!notif.is_read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                        </div>
                        <p className="text-sm text-muted-foreground">{notif.message}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{timeAgo(notif.created_at)}</span>
                          {notif.is_broadcast && <span>📢 לכל הצוות</span>}
                          {notif.created_by_name && <span>מאת: {notif.created_by_name}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {!notif.is_read && (
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={e => { e.stopPropagation(); markAsRead(notif.id); }}>
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={e => { e.stopPropagation(); handleDelete(notif.id); }}>
                          <Trash2 className="h-3.5 w-3.5" />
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

export default StaffNotifications;
