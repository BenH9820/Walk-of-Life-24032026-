import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { LogOut, Users, MessageSquare, TrendingUp, Clock, FileText, Ambulance, Calendar, MessageCircle, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardAnalytics from "@/components/staff/DashboardAnalytics";
import CasesList from "@/components/staff/CasesList";
import { Link } from "react-router-dom";

const StaffDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [staffProfile, setStaffProfile] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        navigate("/staff/login");
        return;
      }

      // Check if user has staff role
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .in('role', ['admin', 'staff'])
        .maybeSingle();

      if (roleError) throw roleError;

      if (!roleData) {
        toast.error("Access denied. Staff credentials required.");
        await supabase.auth.signOut();
        navigate("/staff/login");
        return;
      }

      setUserRole(roleData.role);

      // Get staff profile
      const { data: profileData } = await supabase
        .from('staff_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      setStaffProfile(profileData);
    } catch (error: any) {
      console.error('Auth check error:', error);
      toast.error("Authentication error");
      navigate("/staff/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/staff/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Walk of Life - Staff Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              {staffProfile?.full_name || "Staff Member"} 
              <Badge variant="secondary" className="ml-2">{userRole}</Badge>
            </p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-8 lg:w-[960px]">
            <TabsTrigger value="overview">
              <TrendingUp className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="cases">
              <MessageSquare className="h-4 w-4 mr-2" />
              Cases
            </TabsTrigger>
            <TabsTrigger value="events">
              <Calendar className="h-4 w-4 mr-2" />
              אירועים
            </TabsTrigger>
            <TabsTrigger value="feedback">
              <MessageCircle className="h-4 w-4 mr-2" />
              משוב
            </TabsTrigger>
            <TabsTrigger value="store">
              <ShoppingBag className="h-4 w-4 mr-2" />
              חנות
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <Users className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="documents">
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </TabsTrigger>
            <TabsTrigger value="ambulance">
              <Ambulance className="h-4 w-4 mr-2" />
              יוסי אמבולנס
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DashboardAnalytics />
          </TabsContent>

          <TabsContent value="cases">
            <CasesList />
          </TabsContent>

          <TabsContent value="events">
            <Card>
              <CardHeader>
                <CardTitle>ניהול אירועים ומתנדבים</CardTitle>
                <CardDescription>מערכת לתיאום אירועים, שיבוץ מתנדבים וניהול מטופלים</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  מערכת חכמה לניהול ותיאום אירועים אישיים וקהילתיים למטופלים, תוך חיבור מדויק בין צרכי המטופל, מיקום האירוע, וזמינות המתנדבים והמומחים.
                </p>
                <Link to="/events-management">
                  <Button className="w-full" size="lg">
                    <Calendar className="h-5 w-5 mr-2" />
                    עבור למערכת ניהול האירועים
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback">
            <Card>
              <CardHeader>
                <CardTitle>משוב משפחות</CardTitle>
                <CardDescription>שאלוני משוב ודירוגים מהמשפחות</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  צפייה, ניהול ושליחת שאלוני משוב למשפחות המטופלים. המערכת מאפשרת לעקוב אחר רמת שביעות הרצון ולשפר את השירות.
                </p>
                <Link to="/staff/feedback">
                  <Button className="w-full" size="lg">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    עבור לניהול משוב משפחות
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="store">
            <Card>
              <CardHeader>
                <CardTitle>ניהול החנות</CardTitle>
                <CardDescription>ניהול מוצרים, מחירים והנחות בחנות</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  מערכת מקיפה לניהול מוצרי החנות: יצירה, עריכה ומחיקה של מוצרים, ניהול מחירים, תמונות ומלאי.
                </p>
                <Link to="/admin/store">
                  <Button className="w-full" size="lg">
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    עבור לניהול החנות
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Analytics</CardTitle>
                <CardDescription>Comprehensive insights and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <DashboardAnalytics detailed />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Documents Management</CardTitle>
              </CardHeader>
              <CardContent>
                <Link to="/admin/documents">
                  <Button className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Manage Transparency Documents
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ambulance">
            <Card>
              <CardHeader>
                <CardTitle>ניהול בקשות יוסי אמבולנס</CardTitle>
                <CardDescription>תיאום הסעות עם יוסי אמבולנס</CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/admin/ambulance">
                  <Button className="w-full">
                    <Ambulance className="h-4 w-4 mr-2" />
                    עבור לניהול בקשות הסעה
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default StaffDashboard;