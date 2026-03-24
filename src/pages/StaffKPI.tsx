import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  ArrowLeft, Target, TrendingUp, TrendingDown, Minus,
  Heart, Ambulance, Calendar, Users, Star, MessageSquare,
  DollarSign, CheckCircle2, Clock
} from 'lucide-react';
import logoMain from '@/assets/logo-main.png';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface KPI {
  id: string;
  label: string;
  description: string;
  current: number;
  target: number;
  unit: string;
  icon: React.ReactNode;
  category: string;
  trend: 'up' | 'down' | 'flat';
  trendValue: string;
}

const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#6366f1', '#14b8a6'];

const StaffKPI = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year'>('month');
  const [statusData, setStatusData] = useState<any[]>([]);
  const [monthlyData, setMonthlyData] = useState<any[]>([]);

  useEffect(() => {
    checkAuthAndLoad();
  }, [period]);

  const getDateRange = () => {
    const now = new Date();
    let start: Date;
    if (period === 'month') {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === 'quarter') {
      const q = Math.floor(now.getMonth() / 3) * 3;
      start = new Date(now.getFullYear(), q, 1);
    } else {
      start = new Date(now.getFullYear(), 0, 1);
    }
    return { start: start.toISOString(), end: now.toISOString() };
  };

  const getPrevDateRange = () => {
    const now = new Date();
    let start: Date, end: Date;
    if (period === 'month') {
      start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      end = new Date(now.getFullYear(), now.getMonth(), 0);
    } else if (period === 'quarter') {
      const q = Math.floor(now.getMonth() / 3) * 3;
      start = new Date(now.getFullYear(), q - 3, 1);
      end = new Date(now.getFullYear(), q, 0);
    } else {
      start = new Date(now.getFullYear() - 1, 0, 1);
      end = new Date(now.getFullYear() - 1, 11, 31);
    }
    return { start: start.toISOString(), end: end.toISOString() };
  };

  const checkAuthAndLoad = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { navigate('/staff/login'); return; }
    await loadKPIs();
  };

  const loadKPIs = async () => {
    setLoading(true);
    const { start, end } = getDateRange();
    const prev = getPrevDateRange();

    const [
      wishesCur, wishesPrev, wishesCompleted, wishesCompletedPrev,
      ambulanceCur, ambulancePrev, ambulanceCompleted,
      eventsCur, eventsPrev,
      donorsCur, donorsPrev,
      volunteersCur,
      feedbackCur, feedbackPrev,
      satisfactionRes,
      allWishes
    ] = await Promise.all([
      supabase.from('wish_applications').select('*', { count: 'exact', head: true }).gte('created_at', start).lte('created_at', end),
      supabase.from('wish_applications').select('*', { count: 'exact', head: true }).gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('wish_applications').select('*', { count: 'exact', head: true }).eq('status', 'completed').gte('created_at', start),
      supabase.from('wish_applications').select('*', { count: 'exact', head: true }).eq('status', 'completed').gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('ambulance_requests').select('*', { count: 'exact', head: true }).gte('created_at', start).lte('created_at', end),
      supabase.from('ambulance_requests').select('*', { count: 'exact', head: true }).gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('ambulance_requests').select('*', { count: 'exact', head: true }).eq('status', 'completed').gte('created_at', start),
      supabase.from('events').select('*', { count: 'exact', head: true }).gte('created_at', start).lte('created_at', end),
      supabase.from('events').select('*', { count: 'exact', head: true }).gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('donors').select('*', { count: 'exact', head: true }).gte('created_at', start).lte('created_at', end),
      supabase.from('donors').select('*', { count: 'exact', head: true }).gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('volunteer_specialists').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('family_feedback_surveys').select('*', { count: 'exact', head: true }).eq('status', 'completed').gte('created_at', start),
      supabase.from('family_feedback_surveys').select('*', { count: 'exact', head: true }).eq('status', 'completed').gte('created_at', prev.start).lte('created_at', prev.end),
      supabase.from('family_feedback_surveys').select('overall_satisfaction').not('overall_satisfaction', 'is', null).gte('created_at', start),
      supabase.from('wish_applications').select('status'),
    ]);

    const calcTrend = (cur: number, prev: number): { trend: 'up' | 'down' | 'flat'; value: string } => {
      if (prev === 0) return { trend: cur > 0 ? 'up' : 'flat', value: cur > 0 ? '+100%' : '0%' };
      const pct = Math.round(((cur - prev) / prev) * 100);
      return { trend: pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat', value: `${pct > 0 ? '+' : ''}${pct}%` };
    };

    const wishTrend = calcTrend(wishesCur.count || 0, wishesPrev.count || 0);
    const ambulanceTrend = calcTrend(ambulanceCur.count || 0, ambulancePrev.count || 0);
    const eventsTrend = calcTrend(eventsCur.count || 0, eventsPrev.count || 0);
    const donorsTrend = calcTrend(donorsCur.count || 0, donorsPrev.count || 0);
    const feedbackTrend = calcTrend(feedbackCur.count || 0, feedbackPrev.count || 0);

    const avgSat = satisfactionRes.data?.length
      ? Math.round(satisfactionRes.data.reduce((s: number, r: any) => s + (r.overall_satisfaction || 0), 0) / satisfactionRes.data.length * 10) / 10
      : 0;

    const targets: Record<string, number> = {
      month: 1, quarter: 3, year: 12,
    };
    const multiplier = targets[period];

    const kpiList: KPI[] = [
      {
        id: 'wishes_new', label: 'משאלות חדשות', description: 'מספר משאלות שהוגשו',
        current: wishesCur.count || 0, target: 10 * multiplier, unit: '',
        icon: <Star className="h-5 w-5" />, category: 'משאלות',
        trend: wishTrend.trend, trendValue: wishTrend.value,
      },
      {
        id: 'wishes_completed', label: 'משאלות שהושלמו', description: 'שיעור השלמת משאלות',
        current: wishesCompleted.count || 0, target: 8 * multiplier, unit: '',
        icon: <CheckCircle2 className="h-5 w-5" />, category: 'משאלות',
        trend: calcTrend(wishesCompleted.count || 0, wishesCompletedPrev.count || 0).trend,
        trendValue: calcTrend(wishesCompleted.count || 0, wishesCompletedPrev.count || 0).value,
      },
      {
        id: 'ambulance', label: 'נסיעות אמבולנס', description: 'בקשות הסעה',
        current: ambulanceCur.count || 0, target: 15 * multiplier, unit: '',
        icon: <Ambulance className="h-5 w-5" />, category: 'שירותים',
        trend: ambulanceTrend.trend, trendValue: ambulanceTrend.value,
      },
      {
        id: 'events', label: 'אירועים', description: 'אירועים ופעילויות',
        current: eventsCur.count || 0, target: 5 * multiplier, unit: '',
        icon: <Calendar className="h-5 w-5" />, category: 'שירותים',
        trend: eventsTrend.trend, trendValue: eventsTrend.value,
      },
      {
        id: 'donors', label: 'תורמים חדשים', description: 'תורמים שנרשמו',
        current: donorsCur.count || 0, target: 20 * multiplier, unit: '',
        icon: <DollarSign className="h-5 w-5" />, category: 'גיוס',
        trend: donorsTrend.trend, trendValue: donorsTrend.value,
      },
      {
        id: 'volunteers', label: 'מתנדבים פעילים', description: 'מספר מתנדבים פעילים',
        current: volunteersCur.count || 0, target: 50, unit: '',
        icon: <Users className="h-5 w-5" />, category: 'מתנדבים',
        trend: 'flat', trendValue: '—',
      },
      {
        id: 'feedback', label: 'משובים שהושלמו', description: 'משובי משפחות שהושלמו',
        current: feedbackCur.count || 0, target: 10 * multiplier, unit: '',
        icon: <MessageSquare className="h-5 w-5" />, category: 'איכות',
        trend: feedbackTrend.trend, trendValue: feedbackTrend.value,
      },
      {
        id: 'satisfaction', label: 'שביעות רצון', description: 'ממוצע דירוג שביעות רצון (1-5)',
        current: avgSat, target: 4.5, unit: '/5',
        icon: <Heart className="h-5 w-5" />, category: 'איכות',
        trend: 'flat', trendValue: '—',
      },
    ];

    setKpis(kpiList);

    // Status distribution for wishes
    const statusCounts: Record<string, number> = {};
    allWishes.data?.forEach((w: any) => {
      statusCounts[w.status] = (statusCounts[w.status] || 0) + 1;
    });
    setStatusData(Object.entries(statusCounts).map(([name, value]) => ({ name: translateStatus(name), value })));

    // Monthly trend data (last 6 months)
    const months: any[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthStart = new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
      const monthEnd = new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString();
      months.push({
        label: d.toLocaleDateString('he-IL', { month: 'short', year: '2-digit' }),
        start: monthStart, end: monthEnd,
      });
    }
    const monthlyResults = await Promise.all(
      months.map(async (m) => {
        const [w, a, e] = await Promise.all([
          supabase.from('wish_applications').select('*', { count: 'exact', head: true }).gte('created_at', m.start).lte('created_at', m.end),
          supabase.from('ambulance_requests').select('*', { count: 'exact', head: true }).gte('created_at', m.start).lte('created_at', m.end),
          supabase.from('events').select('*', { count: 'exact', head: true }).gte('created_at', m.start).lte('created_at', m.end),
        ]);
        return { name: m.label, משאלות: w.count || 0, אמבולנס: a.count || 0, אירועים: e.count || 0 };
      })
    );
    setMonthlyData(monthlyResults);
    setLoading(false);
  };

  const translateStatus = (s: string) => {
    const map: Record<string, string> = {
      draft: 'טיוטה', submitted: 'הוגש', pending: 'ממתין', approved: 'אושר',
      completed: 'הושלם', rejected: 'נדחה', cancelled: 'בוטל',
    };
    return map[s] || s;
  };

  const getProgressColor = (pct: number) => {
    if (pct >= 80) return 'text-green-600';
    if (pct >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  const periodLabel = period === 'month' ? 'חודשי' : period === 'quarter' ? 'רבעוני' : 'שנתי';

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
              <Target className="h-6 w-6 text-foreground" />
              <h1 className="text-xl font-bold text-foreground">דשבורד KPI</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Select value={period} onValueChange={(v: any) => setPeriod(v)}>
              <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="month">חודשי</SelectItem>
                <SelectItem value="quarter">רבעוני</SelectItem>
                <SelectItem value="year">שנתי</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" onClick={() => navigate('/staff/portal')}>
              <ArrowLeft className="h-4 w-4 ml-2" />
              חזרה
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {kpis.map(kpi => {
            const pct = kpi.target > 0 ? Math.min(Math.round((kpi.current / kpi.target) * 100), 100) : 0;
            return (
              <Card key={kpi.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-5 pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                        {kpi.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{kpi.label}</p>
                        <p className="text-xs text-muted-foreground">{kpi.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendIcon trend={kpi.trend} />
                      <span className={`text-xs font-medium ${kpi.trend === 'up' ? 'text-green-600' : kpi.trend === 'down' ? 'text-red-600' : 'text-muted-foreground'}`}>
                        {kpi.trendValue}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className={`text-2xl font-bold ${getProgressColor(pct)}`}>{kpi.current}</span>
                    <span className="text-sm text-muted-foreground">/ {kpi.target}{kpi.unit}</span>
                  </div>
                  <Progress value={pct} className="h-2 mb-1" />
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${getProgressColor(pct)}`}>{pct}%</span>
                    <Badge variant="outline" className="text-xs">{kpi.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Monthly Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">מגמה חודשית (6 חודשים אחרונים)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="משאלות" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="אמבולנס" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="אירועים" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Wish Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">התפלגות סטטוס משאלות</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                {statusData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%" cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {statusData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    אין נתונים להצגה
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        <Card className="mt-6">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">סיכום {periodLabel}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-lg font-bold text-green-600">
                  {kpis.filter(k => (k.current / k.target) >= 0.8).length}
                </p>
                <p className="text-xs text-muted-foreground">יעדים שהושגו (80%+)</p>
              </div>
              <div>
                <p className="text-lg font-bold text-yellow-600">
                  {kpis.filter(k => (k.current / k.target) >= 0.5 && (k.current / k.target) < 0.8).length}
                </p>
                <p className="text-xs text-muted-foreground">בדרך להשגה (50-79%)</p>
              </div>
              <div>
                <p className="text-lg font-bold text-red-600">
                  {kpis.filter(k => (k.current / k.target) < 0.5).length}
                </p>
                <p className="text-xs text-muted-foreground">דורשים תשומת לב (&lt;50%)</p>
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  {Math.round(kpis.reduce((s, k) => s + Math.min((k.current / k.target) * 100, 100), 0) / kpis.length)}%
                </p>
                <p className="text-xs text-muted-foreground">ציון כללי</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StaffKPI;
