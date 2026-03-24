import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Loader2, RefreshCw, CheckCircle, Trash2, Settings } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface Domain {
  id: string;
  name: string;
  status: string;
  region: string;
  created_at: string;
  records?: {
    record: string;
    name: string;
    type: string;
    value: string;
    status: string;
  }[];
}

const AdminResendDomains = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [domains, setDomains] = useState<Domain[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<string | null>(null);
  const [settingsDialog, setSettingsDialog] = useState<Domain | null>(null);
  const [openTracking, setOpenTracking] = useState(false);
  const [clickTracking, setClickTracking] = useState(false);

  useEffect(() => {
    checkAuth();
    loadDomains();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin-login");
    }
  };

  const loadDomains = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("resend-domain-management", {
        body: { action: "list" },
      });

      if (error) throw error;

      setDomains(data.data || []);
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerify = async (domainId: string) => {
    setActionLoading(domainId);
    try {
      const { error } = await supabase.functions.invoke("resend-domain-management", {
        body: { 
          action: "verify",
          domainId,
        },
      });

      if (error) throw error;

      toast({
        title: "בקשת אימות נשלחה",
        description: "הדומיין בתהליך אימות",
      });

      await loadDomains();
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleUpdate = async () => {
    if (!settingsDialog) return;
    
    setActionLoading(settingsDialog.id);
    try {
      const { data, error } = await supabase.functions.invoke("resend-domain-management", {
        body: { 
          action: "update",
          domainId: settingsDialog.id,
          openTracking,
          clickTracking,
        },
      });

      if (error) throw error;

      toast({
        title: "עודכן בהצלחה",
        description: "הגדרות הדומיין עודכנו",
      });

      setSettingsDialog(null);
      await loadDomains();
    } catch (error: any) {
      console.error("Update error:", error);
      toast({
        title: "שגיאה בעדכון",
        description: String(error?.message || "שגיאה לא ידועה").substring(0, 200),
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (domainId: string) => {
    setActionLoading(domainId);
    try {
      const { error } = await supabase.functions.invoke("resend-domain-management", {
        body: { 
          action: "delete",
          domainId,
        },
      });

      if (error) throw error;

      toast({
        title: "נמחק בהצלחה",
        description: "הדומיין הוסר",
      });

      setDeleteDialog(null);
      await loadDomains();
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "verified":
      case "success":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8" dir="rtl">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-purple-900">ניהול דומיינים Resend</h1>
            <Button onClick={loadDomains} disabled={isLoading}>
              <RefreshCw className={`ml-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
              רענן
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
            </div>
          ) : domains.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-600">לא נמצאו דומיינים</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {domains.map((domain) => (
                <Card key={domain.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-purple-900">{domain.name}</h3>
                      <p className={`text-sm mt-1 ${getStatusColor(domain.status)}`}>
                        סטטוס: {domain.status}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        אזור: {domain.region} | נוצר: {new Date(domain.created_at).toLocaleDateString('he-IL')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSettingsDialog(domain);
                          setOpenTracking(false);
                          setClickTracking(false);
                        }}
                        disabled={actionLoading === domain.id || domain.status !== "verified"}
                        title={domain.status !== "verified" ? "ניתן לעדכן הגדרות רק לדומיין מאומת" : ""}
                      >
                        <Settings className="h-4 w-4 ml-1" />
                        הגדרות
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleVerify(domain.id)}
                        disabled={actionLoading === domain.id}
                      >
                        {actionLoading === domain.id ? (
                          <Loader2 className="h-4 w-4 ml-1 animate-spin" />
                        ) : (
                          <CheckCircle className="h-4 w-4 ml-1" />
                        )}
                        אמת
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setDeleteDialog(domain.id)}
                        disabled={actionLoading === domain.id}
                      >
                        <Trash2 className="h-4 w-4 ml-1" />
                        מחק
                      </Button>
                    </div>
                  </div>

                  {domain.records && domain.records.length > 0 && (
                    <div className="mt-4 border-t pt-4">
                      <h4 className="font-semibold text-sm mb-2">רשומות DNS:</h4>
                      <div className="space-y-2">
                        {domain.records.map((record, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded text-sm">
                            <div className="grid grid-cols-4 gap-2">
                              <div>
                                <span className="font-medium">סוג:</span> {record.type}
                              </div>
                              <div className="col-span-2">
                                <span className="font-medium">ערך:</span> {record.value}
                              </div>
                              <div className={getStatusColor(record.status)}>
                                {record.status}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>האם אתה בטוח?</AlertDialogTitle>
            <AlertDialogDescription>
              פעולה זו תמחק את הדומיין לצמיתות. לא ניתן לבטל פעולה זו.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>ביטול</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteDialog && handleDelete(deleteDialog)}
              className="bg-red-600 hover:bg-red-700"
            >
              מחק
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Settings Dialog */}
      <AlertDialog open={!!settingsDialog} onOpenChange={() => setSettingsDialog(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>הגדרות דומיין</AlertDialogTitle>
            <AlertDialogDescription>
              עדכן את הגדרות המעקב עבור {settingsDialog?.name}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="open-tracking">מעקב פתיחות</Label>
              <Switch
                id="open-tracking"
                checked={openTracking}
                onCheckedChange={setOpenTracking}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="click-tracking">מעקב קליקים</Label>
              <Switch
                id="click-tracking"
                checked={clickTracking}
                onCheckedChange={setClickTracking}
              />
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>ביטול</AlertDialogCancel>
            <AlertDialogAction onClick={handleUpdate}>
              {actionLoading === settingsDialog?.id ? (
                <Loader2 className="h-4 w-4 ml-1 animate-spin" />
              ) : null}
              שמור
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminResendDomains;
