import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, Users, ClipboardList, FileText } from "lucide-react";
import { toast } from "sonner";

export default function EventsManagement() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userRegions, setUserRegions] = useState<string[]>([]);
  const [stats, setStats] = useState({
    totalEvents: 0,
    activeEvents: 0,
    volunteers: 0,
    patients: 0,
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/staff-login");
        return;
      }

      // Check user role
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .single();

      if (!roles || (roles.role !== "admin" && roles.role !== "staff")) {
        toast.error("אין לך הרשאות לגשת לדף זה");
        navigate("/");
        return;
      }

      setUserRole(roles.role);

      // Get user's regions if not admin
      if (roles.role !== "admin") {
        const { data: regions } = await supabase
          .from("regional_coordinators")
          .select("region")
          .eq("user_id", user.id);

        if (regions) {
          setUserRegions(regions.map((r) => r.region));
        }
      }

      await fetchStats();
    } catch (error) {
      console.error("Error checking auth:", error);
      navigate("/staff-login");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    const { data: events } = await supabase
      .from("events")
      .select("id, status");

    const { data: volunteers } = await supabase
      .from("volunteer_specialists")
      .select("id")
      .eq("is_active", true);

    const { data: patients } = await supabase
      .from("patients")
      .select("id");

    setStats({
      totalEvents: events?.length || 0,
      activeEvents: events?.filter((e) => 
        e.status === "waiting_assignment" || 
        e.status === "assigned" || 
        e.status === "approved"
      ).length || 0,
      volunteers: volunteers?.length || 0,
      patients: patients?.length || 0,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">טוען נתונים...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">מערכת ניהול אירועים ומתנדבים</h1>
        <p className="text-muted-foreground">
          {userRole === "admin" ? "ניהול ארצי" : `ניהול אזורי - ${userRegions.join(", ")}`}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">סה״כ אירועים</p>
              <p className="text-3xl font-bold">{stats.totalEvents}</p>
            </div>
            <Calendar className="h-8 w-8 text-primary" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">אירועים פעילים</p>
              <p className="text-3xl font-bold">{stats.activeEvents}</p>
            </div>
            <ClipboardList className="h-8 w-8 text-blue-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">מתנדבים פעילים</p>
              <p className="text-3xl font-bold">{stats.volunteers}</p>
            </div>
            <Users className="h-8 w-8 text-green-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">מטופלים</p>
              <p className="text-3xl font-bold">{stats.patients}</p>
            </div>
            <FileText className="h-8 w-8 text-purple-500" />
          </div>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Button onClick={() => navigate("/events-management/new-event")}>
          <Plus className="mr-2 h-4 w-4" />
          אירוע חדש
        </Button>
        <Button variant="outline" onClick={() => navigate("/events-management/patients")}>
          <Users className="mr-2 h-4 w-4" />
          ניהול מטופלים
        </Button>
        <Button variant="outline" onClick={() => navigate("/events-management/volunteers")}>
          <Users className="mr-2 h-4 w-4" />
          ניהול מתנדבים
        </Button>
      </div>

      {/* Tabs for Events */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">כל האירועים</TabsTrigger>
          <TabsTrigger value="waiting">ממתינים לשיבוץ</TabsTrigger>
          <TabsTrigger value="active">פעילים</TabsTrigger>
          <TabsTrigger value="completed">הושלמו</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <EventsList filter="all" userRegions={userRegions} isAdmin={userRole === "admin"} />
        </TabsContent>

        <TabsContent value="waiting">
          <EventsList filter="waiting_assignment" userRegions={userRegions} isAdmin={userRole === "admin"} />
        </TabsContent>

        <TabsContent value="active">
          <EventsList filter="active" userRegions={userRegions} isAdmin={userRole === "admin"} />
        </TabsContent>

        <TabsContent value="completed">
          <EventsList filter="completed" userRegions={userRegions} isAdmin={userRole === "admin"} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EventsList({ 
  filter, 
  userRegions, 
  isAdmin 
}: { 
  filter: string; 
  userRegions: string[]; 
  isAdmin: boolean;
}) {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("events")
        .select(`
          *,
          patients (full_name, id_number),
          event_volunteers (
            id,
            volunteer_specialists (full_name, specialty)
          )
        `)
        .order("created_at", { ascending: false });

      // Filter by regions if not admin
      if (!isAdmin && userRegions.length > 0) {
        query = query.in("region", userRegions as any);
      }

      // Filter by status
      if (filter === "waiting_assignment") {
        query = query.eq("status", "waiting_assignment");
      } else if (filter === "active") {
        query = query.in("status", ["assigned", "approved", "awaiting_family_approval"]);
      } else if (filter === "completed") {
        query = query.eq("status", "completed");
      }

      const { data, error } = await query;

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error("Error fetching events:", error);
      toast.error("שגיאה בטעינת אירועים");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; text: string }> = {
      waiting_assignment: { variant: "secondary", text: "ממתין לשיבוץ" },
      assigned: { variant: "default", text: "שובץ" },
      awaiting_family_approval: { variant: "outline", text: "באישור משפחה" },
      approved: { variant: "default", text: "אושר" },
      completed: { variant: "default", text: "הושלם" },
      cancelled: { variant: "destructive", text: "בוטל" },
    };

    const statusInfo = variants[status] || { variant: "secondary", text: status };
    return <Badge variant={statusInfo.variant as any}>{statusInfo.text}</Badge>;
  };

  const getEventTypeText = (type: string) => {
    const types: Record<string, string> = {
      last_wish: "משאלה אחרונה",
      welfare_activity: "פעילות רווחה",
      visit: "ביקור",
      emotional_therapy: "טיפול רגשי",
      paramedical_therapy: "טיפול פארה-רפואי",
      other: "אחר",
    };
    return types[type] || type;
  };

  if (loading) {
    return <div className="text-center py-8">טוען אירועים...</div>;
  }

  if (events.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">לא נמצאו אירועים</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {events.map((event) => (
        <Card 
          key={event.id} 
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate(`/events-management/event/${event.id}`)}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold">{event.patients?.full_name}</h3>
                {getStatusBadge(event.status)}
              </div>
              <p className="text-sm text-muted-foreground mb-1">
                <span className="font-medium">סוג אירוע:</span> {getEventTypeText(event.event_type)}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">תאריך:</span>{" "}
                {new Date(event.requested_date).toLocaleDateString("he-IL")} בשעה{" "}
                {event.requested_time}
              </p>
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground mb-1">
                {event.city}, {event.region}
              </p>
              {event.event_volunteers && event.event_volunteers.length > 0 && (
                <p className="text-sm">
                  <span className="font-medium">מתנדבים:</span> {event.event_volunteers.length}
                </p>
              )}
            </div>
          </div>
          <p className="text-sm line-clamp-2">{event.event_description}</p>
        </Card>
      ))}
    </div>
  );
}
