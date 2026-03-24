import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart
} from 'recharts';
import {
  Users, Heart, Ambulance, Star, ClipboardList, FileText, UserPlus,
  TrendingUp, Calendar, ArrowLeft, Building2, HandHeart, MessageSquare
} from 'lucide-react';
import { toast } from 'sonner';
import logoMain from '@/assets/logo-main.png';

interface DashboardStats {
  patients: number;
  wishes: number;
  wishesByStatus: Record<string, number>;
  events: number;
  eventsByStatus: Record<string, number>;
  volunteers: number;
  activeVolunteers: number;
  ambulanceRequests: number;
  ambulanceByStatus: Record<string, number>;
  donors: number;
  totalDonations: number;
  familyFeedback: number;
  institutionalFeedback: number;
  inKindDonations: number;
  conversations: number;
  monthlyWishes: { month: string; count: number }[];
  monthlyAmbulance: { month: string; count: number }[];
}

const COLORS = ['#7c3aed', '#008080', '#d4af37', '#e11d48', '#059669', '#2563eb', '#f97316', '#6366f1'];

const statusLabels: Record<string, string> = {
  pending: 'ממתין',
  submitted: 'הוגשה',
  under_review: 'בבדיקה',
  approved: 'אושרה',
  in_progress: 'בביצוע',
  completed: 'הושלמה',
  cancelled: 'בוטלה',
  rejected: 'נדחתה',
  planned: 'מתוכנן',
  confirmed: 'אושר',
  active: 'פעיל',
  new: 'חדש',
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [period, setPeriod] = useState<'all' | 'year' | 'month'>('all');

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!loading) loadStats();
  }, [period]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/staff/login');
      return;
    }
    setLoading(false);
    loadStats();
  };

  const getDateFilter = () => {
    const now = new Date();
    if (period === 'month') {
      return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    }
    if (period === 'year') {
      return new Date(now.getFullYear(), 0, 1).toISOString();
    }
    return null;
  };

  const loadStats = async () => {
    try {
      const dateFilter = getDateFilter();

      // Parallel queries
      const [
        wishesRes, eventsRes, volunteersRes, ambulanceRes,
        donorsRes, familyFbRes, instFbRes, inKindRes,
        patientsRes, convsRes
      ] = await Promise.all([
        supabase.from('wish_applications').select('status, created_at'),
        supabase.from('events').select('status, created_at'),
        supabase.from('volunteer_specialists').select('is_active, created_at'),
        supabase.from('ambulance_requests').select('status, created_at, trip_date'),
        supabase.from('donors').select('donation_amount, created_at'),
        supabase.from('family_feedback_surveys').select('created_at'),
        supabase.from('institutional_feedback').select('created_at'),
        supabase.from('in_kind_donations').select('created_at'),
        supabase.from('patients').select('created_at'),
        supabase.from('conversations').select('created_at'),
      ]);

      const filterByDate = (items: any[] | null) => {
        if (!dateFilter || !items) return items || [];
        return items.filter(i => i.created_at >= dateFilter);
      };

      const wishes = filterByDate(wishesRes.data);
      const events = filterByDate(eventsRes.data);
      const volunteers = filterByDate(volunteersRes.data);
      const ambulance = filterByDate(ambulanceRes.data);
      const donors = filterByDate(donorsRes.data);
      const familyFb = filterByDate(familyFbRes.data);
      const instFb = filterByDate(instFbRes.data);
      const inKind = filterByDate(inKindRes.data);
      const patients = filterByDate(patientsRes.data);
      const convs = filterByDate(convsRes.data);

      // Count by status
      const countByField = (items: any[], field: string) => {
        const counts: Record<string, number> = {};
        items.forEach(i => {
          const val = i[field] || 'unknown';
          counts[val] = (counts[val] || 0) + 1;
        });
        return counts;
      };

      // Monthly aggregation
      const monthlyAgg = (items: any[]) => {
        const months: Record<string, number> = {};
        items.forEach(i => {
          const date = new Date(i.created_at);
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          months[key] = (months[key] || 0) + 1;
        });
        return Object.entries(months)
          .sort(([a], [b]) => a.localeCompare(b))
          .slice(-12)
          .map(([month, count]) => ({ month, count }));
      };

      setStats({
        patients: patients.length,
        wishes: wishes.length,
        wishesByStatus: countByField(wishes, 'status'),
        events: events.length,
        eventsByStatus: countByField(events, 'status'),
        volunteers: volunteers.length,
        activeVolunteers: volunteers.filter((v: any) => v.is_active).length,
        ambulanceRequests: ambulance.length,
        ambulanceByStatus: countByField(ambulance, 'status'),
        donors: donors.length,
        totalDonations: donors.reduce((sum: number, d: any) => sum + (d.donation_amount || 0), 0),
        familyFeedback: familyFb.length,
        institutionalFeedback: instFb.length,
        inKindDonations: inKind.length,
        conversations: convs.length,
        monthlyWishes: monthlyAgg(wishes),
        monthlyAmbulance: monthlyAgg(ambulance),
      });
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
      toast.error('שגיאה בטעינת הנתונים');
    }
  };

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const summaryCards = [
    { title: 'משאלות', value: stats.wishes, icon: <Star className="h-5 w-5" />, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { title: 'מטופלים', value: stats.patients, icon: <Users className="h-5 w-5" />, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'אירועים', value: stats.events, icon: <Calendar className="h-5 w-5" />, color: 'text-purple-500', bg: 'bg-purple-50' },
    { title: 'מתנדבים פעילים', value: stats.activeVolunteers, icon: <UserPlus className="h-5 w-5" />, color: 'text-green-500', bg: 'bg-green-50' },
    { title: 'נסיעות אמבולנס', value: stats.ambulanceRequests, icon: <Ambulance className="h-5 w-5" />, color: 'text-red-500', bg: 'bg-red-50' },
    { title: 'תורמים', value: stats.donors, icon: <Heart className="h-5 w-5" />, color: 'text-pink-500', bg: 'bg-pink-50' },
    { title: 'משובי משפחות', value: stats.familyFeedback, icon: <ClipboardList className="h-5 w-5" />, color: 'text-orange-500', bg: 'bg-orange-50' },
    { title: 'משובים מוסדיים', value: stats.institutionalFeedback, icon: <Building2 className="h-5 w-5" />, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { title: 'תרומות בעין', value: stats.inKindDonations, icon: <HandHeart className="h-5 w-5" />, color: 'text-rose-500', bg: 'bg-rose-50' },
    { title: 'שיחות צ\'אטבוט', value: stats.conversations, icon: <MessageSquare className="h-5 w-5" />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  ];

  const wishStatusData = Object.entries(stats.wishesByStatus).map(([key, value]) => ({
    name: statusLabels[key] || key,
    value,
  }));

  const ambulanceStatusData = Object.entries(stats.ambulanceByStatus).map(([key, value]) => ({
    name: statusLabels[key] || key,
    value,
  }));

  const eventStatusData = Object.entries(stats.eventsByStatus).map(([key, value]) => ({
    name: statusLabels[key] || key,
    value,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoMain} alt="משעול החיים" className="h-10" />
            <div>
              <h1 className="text-xl font-bold text-foreground">דשבורד ניהולי</h1>
              <p className="text-sm text-muted-foreground">סיכום פעילות העמותה</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={period} onValueChange={(v: any) => setPeriod(v)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">כל הזמנים</SelectItem>
                <SelectItem value="year">שנה נוכחית</SelectItem>
                <SelectItem value="month">חודש נוכחי</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" asChild>
              <Link to="/staff/portal">
                <ArrowLeft className="h-4 w-4 ml-2" />
                חזרה לפורטל
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {summaryCards.map((card) => (
            <Card key={card.title} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`${card.bg} ${card.color} p-2 rounded-lg`}>
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{card.value}</p>
                    <p className="text-xs text-muted-foreground">{card.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Donations highlight */}
        {stats.totalDonations > 0 && (
          <Card className="bg-gradient-to-l from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-4 flex items-center gap-4">
              <Heart className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">סה&quot;כ תרומות</p>
                <p className="text-2xl font-bold text-primary">₪{stats.totalDonations.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Charts */}
        <Tabs defaultValue="wishes" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="wishes">משאלות</TabsTrigger>
            <TabsTrigger value="ambulance">אמבולנס</TabsTrigger>
            <TabsTrigger value="events">אירועים</TabsTrigger>
            <TabsTrigger value="trends">מגמות</TabsTrigger>
          </TabsList>

          <TabsContent value="wishes">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">משאלות לפי סטטוס</CardTitle>
                </CardHeader>
                <CardContent>
                  {wishStatusData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie data={wishStatusData} cx="50%" cy="50%" outerRadius={100} dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                          {wishStatusData.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">משאלות לפי חודש</CardTitle>
                </CardHeader>
                <CardContent>
                  {stats.monthlyWishes.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={stats.monthlyWishes}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="count" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.2} name="משאלות" />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ambulance">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">נסיעות לפי סטטוס</CardTitle>
                </CardHeader>
                <CardContent>
                  {ambulanceStatusData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie data={ambulanceStatusData} cx="50%" cy="50%" outerRadius={100} dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                          {ambulanceStatusData.map((_, i) => (
                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">נסיעות לפי חודש</CardTitle>
                </CardHeader>
                <CardContent>
                  {stats.monthlyAmbulance.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={stats.monthlyAmbulance}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#e11d48" name="נסיעות" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">אירועים לפי סטטוס</CardTitle>
              </CardHeader>
              <CardContent>
                {eventStatusData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={eventStatusData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#7c3aed" name="אירועים" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">מגמות פעילות</CardTitle>
                <CardDescription>משאלות ונסיעות אמבולנס לפי חודש</CardDescription>
              </CardHeader>
              <CardContent>
                {(stats.monthlyWishes.length > 0 || stats.monthlyAmbulance.length > 0) ? (
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" type="category" allowDuplicatedCategory={false} />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />
                      <Line data={stats.monthlyWishes} type="monotone" dataKey="count" stroke="#7c3aed" name="משאלות" strokeWidth={2} />
                      <Line data={stats.monthlyAmbulance} type="monotone" dataKey="count" stroke="#e11d48" name="אמבולנס" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-center text-muted-foreground py-12">אין נתונים להצגה</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
