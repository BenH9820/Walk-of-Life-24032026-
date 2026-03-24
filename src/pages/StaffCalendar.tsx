import { useEffect, useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  ArrowLeft, ChevronRight, ChevronLeft, Calendar as CalendarIcon,
  Ambulance, Star, Calendar, Users
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths, getDay, isSameMonth } from 'date-fns';
import { he } from 'date-fns/locale';
import logoMain from '@/assets/logo-main.png';
import { toast } from 'sonner';

interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  type: 'event' | 'ambulance' | 'wish';
  status: string;
  time?: string;
  description?: string;
}

const typeConfig = {
  event: { label: 'אירוע', color: 'bg-purple-500', textColor: 'text-purple-700', bgLight: 'bg-purple-50', icon: Calendar },
  ambulance: { label: 'אמבולנס', color: 'bg-red-500', textColor: 'text-red-700', bgLight: 'bg-red-50', icon: Ambulance },
  wish: { label: 'משאלה', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgLight: 'bg-yellow-50', icon: Star },
};

const hebrewDays = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];

const StaffCalendar = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'event' | 'ambulance' | 'wish'>('all');

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (!loading) loadData();
  }, [currentMonth]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/staff/login');
      return;
    }
    setLoading(false);
    loadData();
  };

  const loadData = async () => {
    try {
      const monthStart = format(startOfMonth(currentMonth), 'yyyy-MM-dd');
      const monthEnd = format(endOfMonth(currentMonth), 'yyyy-MM-dd');

      const [eventsRes, ambulanceRes, wishesRes] = await Promise.all([
        supabase.from('events')
          .select('id, requested_date, requested_time, event_type, event_description, status')
          .gte('requested_date', monthStart)
          .lte('requested_date', monthEnd),
        supabase.from('ambulance_requests')
          .select('id, trip_date, trip_time, patient_name, destination_address, status')
          .gte('trip_date', monthStart)
          .lte('trip_date', monthEnd),
        supabase.from('wish_applications')
          .select('id, created_at, patient_name, wish_description, status, preferred_dates')
          .gte('created_at', `${monthStart}T00:00:00`)
          .lte('created_at', `${monthEnd}T23:59:59`),
      ]);

      const calEvents: CalendarEvent[] = [];

      eventsRes.data?.forEach(e => {
        calEvents.push({
          id: e.id,
          date: new Date(e.requested_date),
          title: `${e.event_type} - ${e.event_description?.substring(0, 40) || ''}`,
          type: 'event',
          status: e.status,
          time: e.requested_time,
          description: e.event_description,
        });
      });

      ambulanceRes.data?.forEach(a => {
        calEvents.push({
          id: a.id,
          date: new Date(a.trip_date),
          title: `הסעה: ${a.patient_name} → ${a.destination_address?.substring(0, 30) || ''}`,
          type: 'ambulance',
          status: a.status,
          time: a.trip_time,
        });
      });

      wishesRes.data?.forEach(w => {
        calEvents.push({
          id: w.id,
          date: new Date(w.created_at),
          title: `משאלה: ${w.patient_name} - ${w.wish_description?.substring(0, 30) || ''}`,
          type: 'wish',
          status: w.status,
        });
      });

      setEvents(calEvents);
    } catch (error) {
      console.error('Error loading calendar data:', error);
      toast.error('שגיאה בטעינת נתוני לוח השנה');
    }
  };

  const filteredEvents = useMemo(() => {
    if (filterType === 'all') return events;
    return events.filter(e => e.type === filterType);
  }, [events, filterType]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad beginning of month (Sunday = 0 in getDay)
  const startDayOfWeek = getDay(monthStart);
  const paddingDays = Array(startDayOfWeek).fill(null);

  const selectedDayEvents = useMemo(() => {
    if (!selectedDay) return [];
    return filteredEvents.filter(e => isSameDay(e.date, selectedDay));
  }, [selectedDay, filteredEvents]);

  const getEventsForDay = (day: Date) => filteredEvents.filter(e => isSameDay(e.date, day));

  const today = new Date();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoMain} alt="משעול החיים" className="h-10" />
            <div>
              <h1 className="text-xl font-bold text-foreground">לוח שנה משולב</h1>
              <p className="text-sm text-muted-foreground">אירועים, נסיעות ומשאלות</p>
            </div>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="/staff/portal">
              <ArrowLeft className="h-4 w-4 ml-2" />
              חזרה לפורטל
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <h2 className="text-lg font-semibold min-w-[160px] text-center">
              {format(currentMonth, 'MMMM yyyy', { locale: he })}
            </h2>
            <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setCurrentMonth(new Date())}>
              היום
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Select value={filterType} onValueChange={(v: any) => setFilterType(v)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">הכל</SelectItem>
                <SelectItem value="event">אירועים</SelectItem>
                <SelectItem value="ambulance">אמבולנס</SelectItem>
                <SelectItem value="wish">משאלות</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-4 text-sm">
          {Object.entries(typeConfig).map(([key, cfg]) => (
            <div key={key} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${cfg.color}`} />
              <span className="text-muted-foreground">{cfg.label}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          {/* Calendar Grid */}
          <Card>
            <CardContent className="p-3">
              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1 mb-1">
                {hebrewDays.map(day => (
                  <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Days grid */}
              <div className="grid grid-cols-7 gap-1">
                {paddingDays.map((_, i) => (
                  <div key={`pad-${i}`} className="min-h-[80px]" />
                ))}
                {days.map(day => {
                  const dayEvents = getEventsForDay(day);
                  const isToday = isSameDay(day, today);
                  const isSelected = selectedDay && isSameDay(day, selectedDay);

                  return (
                    <div
                      key={day.toISOString()}
                      onClick={() => setSelectedDay(day)}
                      className={`min-h-[80px] p-1 rounded-lg border cursor-pointer transition-all hover:border-primary/50
                        ${isToday ? 'bg-primary/5 border-primary/30' : 'border-transparent'}
                        ${isSelected ? 'ring-2 ring-primary border-primary' : ''}
                      `}
                    >
                      <div className={`text-xs font-medium mb-1 ${isToday ? 'text-primary font-bold' : 'text-foreground'}`}>
                        {format(day, 'd')}
                      </div>
                      <div className="space-y-0.5">
                        {dayEvents.slice(0, 3).map(ev => (
                          <div
                            key={ev.id}
                            className={`text-[10px] leading-tight px-1 py-0.5 rounded truncate ${typeConfig[ev.type].bgLight} ${typeConfig[ev.type].textColor}`}
                          >
                            {ev.time && <span className="font-medium">{ev.time} </span>}
                            {typeConfig[ev.type].label}
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div className="text-[10px] text-muted-foreground text-center">
                            +{dayEvents.length - 3} נוספים
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Side panel - selected day details */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                {selectedDay
                  ? format(selectedDay, 'EEEE, d בMMMM yyyy', { locale: he })
                  : 'בחר יום לצפייה בפרטים'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!selectedDay && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  לחץ על יום בלוח השנה כדי לראות את הפעילויות
                </p>
              )}
              {selectedDay && selectedDayEvents.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  אין פעילויות ביום זה
                </p>
              )}
              {selectedDayEvents.map(ev => {
                const cfg = typeConfig[ev.type];
                const Icon = cfg.icon;
                return (
                  <div key={ev.id} className={`p-3 rounded-lg border ${cfg.bgLight}`}>
                    <div className="flex items-start gap-2">
                      <Icon className={`h-4 w-4 mt-0.5 ${cfg.textColor}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="secondary" className="text-[10px]">{cfg.label}</Badge>
                          {ev.time && <span className="text-xs text-muted-foreground">{ev.time}</span>}
                        </div>
                        <p className="text-sm font-medium leading-snug">{ev.title}</p>
                        <Badge variant="outline" className="mt-1 text-[10px]">{ev.status}</Badge>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Monthly summary */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-6 justify-center text-center">
              {Object.entries(typeConfig).map(([key, cfg]) => {
                const count = filteredEvents.filter(e => e.type === key).length;
                const Icon = cfg.icon;
                return (
                  <div key={key} className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${cfg.textColor}`} />
                    <div>
                      <p className="text-xl font-bold">{count}</p>
                      <p className="text-xs text-muted-foreground">{cfg.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StaffCalendar;
