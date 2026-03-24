import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Link2, 
  Users, 
  Calendar, 
  Ambulance, 
  MessageSquare, 
  FileText, 
  ClipboardList,
  Heart,
  UserPlus,
  Settings,
  LogOut,
  Home,
  Star,
  Building2,
  Send,
  Database,
  BarChart3,
  ListTodo,
  Bell,
  FileSpreadsheet,
  Target
} from 'lucide-react';
import { toast } from 'sonner';
import logoMain from '@/assets/logo-main.png';
import { FeedbackShareDialog } from '@/components/staff/FeedbackShareDialog';

interface QuickAction {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

const StaffPortal = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate('/staff/login');
      return;
    }
    setUser(session.user);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
    toast.success('התנתקת בהצלחה');
  };

  const quickActions: QuickAction[] = [
    {
      title: 'דשבורד ניהולי',
      description: 'סיכום פעילות, גרפים ונתוני השפעה של העמותה',
      icon: <BarChart3 className="h-8 w-8" />,
      href: '/staff/analytics',
      color: 'bg-violet-600',
    },
    {
      title: 'דשבורד KPI',
      description: 'מדדי ביצוע, יעדים ומגמות העמותה',
      icon: <Target className="h-8 w-8" />,
      href: '/staff/kpi',
      color: 'bg-amber-600',
    },
    {
      title: 'לוח שנה משולב',
      description: 'תצוגת לוח שנה עם אירועים, נסיעות אמבולנס ומשאלות',
      icon: <Calendar className="h-8 w-8" />,
      href: '/staff/calendar',
      color: 'bg-emerald-600',
    },
    {
      title: 'הגשת משאלה חדשה',
      description: 'הגש משאלה עבור מטופל עם כל הפרטים הרפואיים',
      icon: <Star className="h-8 w-8" />,
      href: '/staff/wish-submission',
      color: 'bg-yellow-500',
    },
    {
      title: 'ניהול משימות',
      description: 'יצירה, מעקב ועדכון משימות צוות',
      icon: <ListTodo className="h-8 w-8" />,
      href: '/staff/tasks',
      color: 'bg-teal-600',
    },
    {
      title: 'התראות צוות',
      description: 'צפייה בהתראות ושליחת הודעות לצוות',
      icon: <Bell className="h-8 w-8" />,
      href: '/staff/notifications',
      color: 'bg-indigo-600',
    },
    {
      title: 'ניהול משאלות',
      description: 'מעקב אחר משאלות, עדכון סטטוס ושליחת משוב',
      icon: <Heart className="h-8 w-8" />,
      href: '/staff/wishes',
      color: 'bg-pink-500',
    },
    {
      title: 'יצירת קישורים לטפסים',
      description: 'צור קישורים ישירים לשליחה לרופאים, אחיות ומשפחות',
      icon: <Link2 className="h-8 w-8" />,
      href: '/admin/form-links',
      color: 'bg-blue-500',
    },
    {
      title: 'ניהול אירועים',
      description: 'צפייה וניהול אירועים ומשאלות',
      icon: <Calendar className="h-8 w-8" />,
      href: '/events-management',
      color: 'bg-purple-500',
    },
    {
      title: 'ניהול מטופלים',
      description: 'צפייה ועדכון פרטי מטופלים',
      icon: <Users className="h-8 w-8" />,
      href: '/events-management/patients',
      color: 'bg-green-500',
    },
    {
      title: 'בקשות אמבולנס',
      description: 'ניהול בקשות הסעה יוסי אמבולנס',
      icon: <Ambulance className="h-8 w-8" />,
      href: '/admin/ambulance',
      color: 'bg-red-500',
    },
    {
      title: 'שיחות דניאלה',
      description: 'צפייה בשיחות הצ\'אטבוט וטיפול בפניות',
      icon: <MessageSquare className="h-8 w-8" />,
      href: '/staff/dashboard',
      color: 'bg-indigo-500',
    },
    {
      title: 'אישורי רופאים',
      description: 'מעקב אחר טפסי אישור רופאים',
      icon: <FileText className="h-8 w-8" />,
      href: '/admin/doctor-approvals',
      color: 'bg-teal-500',
    },
    {
      title: 'משוב משפחות',
      description: 'שליחה וניהול משובי משפחות',
      icon: <ClipboardList className="h-8 w-8" />,
      href: '/family-feedback',
      color: 'bg-orange-500',
    },
    {
      title: 'משוב מוסדות',
      description: 'שליחה וניהול משובי מוסדות רפואיים',
      icon: <FileText className="h-8 w-8" />,
      href: '/institutional-feedback',
      color: 'bg-cyan-500',
    },
    {
      title: 'ניהול משובים',
      description: 'צפייה בכל המשובים שהתקבלו',
      icon: <ClipboardList className="h-8 w-8" />,
      href: '/staff/feedback',
      color: 'bg-amber-500',
    },
    {
      title: 'ניהול מתנדבים',
      description: 'צפייה וניהול מתנדבי העמותה',
      icon: <UserPlus className="h-8 w-8" />,
      href: '/events-management/volunteers',
      color: 'bg-pink-500',
    },
    {
      title: 'תרומות בעין',
      description: 'ניהול תרומות שירותים ומוצרים',
      icon: <Heart className="h-8 w-8" />,
      href: '/admin/in-kind-donations',
      color: 'bg-rose-500',
    },
    {
      title: 'ניהול אנשי קשר',
      description: 'ניהול כל אנשי הקשר, תורמים ויבוא נתונים',
      icon: <Database className="h-8 w-8" />,
      href: '/contacts-manager',
      color: 'bg-slate-600',
    },
    {
      title: 'דוחות וייצוא',
      description: 'ייצוא נתוני העמותה לקבצי Excel',
      icon: <FileSpreadsheet className="h-8 w-8" />,
      href: '/staff/reports',
      color: 'bg-cyan-700',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoMain} alt="משעול החיים" className="h-12" />
            <div>
              <h1 className="text-xl font-bold text-foreground">פורטל צוות</h1>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/">
                <Home className="h-4 w-4 ml-2" />
                לאתר הראשי
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 ml-2" />
              התנתק
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-2">ברוך הבא לפורטל הצוות</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            מכאן תוכל לגשת לכל הכלים המקצועיים לניהול פעילות העמותה - יצירת קישורים לטפסים, ניהול מטופלים, אירועים ועוד.
          </p>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quickActions.map((action) => (
            <Link key={action.href} to={action.href}>
              <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`${action.color} text-white p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Send Feedback Section */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-4 text-center">שליחת משובים מהירה</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <FeedbackShareDialog 
              feedbackType="family" 
              trigger={
                <Button variant="outline" className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  שלח משוב משפחות
                </Button>
              }
            />
            <FeedbackShareDialog 
              feedbackType="institutional" 
              trigger={
                <Button variant="outline" className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  שלח משוב מוסדי
                </Button>
              }
            />
          </div>
        </div>

        {/* Admin Settings Link */}
        <div className="mt-8 text-center">
          <Button variant="outline" asChild>
            <Link to="/admin/login" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              הגדרות אדמין מתקדמות
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default StaffPortal;