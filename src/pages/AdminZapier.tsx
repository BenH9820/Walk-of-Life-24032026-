import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Loader2, Send, Link as LinkIcon } from "lucide-react";

interface ZapierSetting {
  id: string;
  setting_key: string;
  webhook_url: string;
  is_active: boolean;
  description: string;
}

const AdminZapier = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [settings, setSettings] = useState<ZapierSetting[]>([]);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/admin/login");
      return;
    }
    fetchSettings();
  };

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from("zapier_settings")
        .select("*")
        .order("setting_key");

      if (error) throw error;
      setSettings(data || []);
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: "שגיאה בטעינת ההגדרות",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (setting: ZapierSetting) => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("zapier_settings")
        .update({
          webhook_url: setting.webhook_url,
          is_active: setting.is_active,
        })
        .eq("id", setting.id);

      if (error) throw error;

      toast({
        title: "הצלחה",
        description: "ההגדרות נשמרו בהצלחה",
      });
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async (webhookUrl: string) => {
    if (!webhookUrl) {
      toast({
        title: "שגיאה",
        description: "נא להזין כתובת webhook",
        variant: "destructive",
      });
      return;
    }

    setTesting(true);
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          test: true,
          timestamp: new Date().toISOString(),
          message: "This is a test from Lovable admin",
        }),
      });

      toast({
        title: "הבקשה נשלחה",
        description: "הבקשה נשלחה ל-Zapier. בדוק את היסטוריית ה-Zap שלך לוודא שהוא הופעל.",
      });
    } catch (error: any) {
      toast({
        title: "שגיאה",
        description: "שגיאה בשליחה ל-Zapier",
        variant: "destructive",
      });
    } finally {
      setTesting(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">הגדרות Zapier</h1>
          <Button onClick={handleLogout} variant="outline">
            התנתק
          </Button>
        </div>

        <div className="mb-6 flex gap-2 flex-wrap">
          <Button onClick={() => navigate("/admin/donors")} variant="outline">
            תורמים
          </Button>
          <Button onClick={() => navigate("/admin/volunteers")} variant="outline">
            מתנדבים
          </Button>
          <Button onClick={() => navigate("/admin/ambulance")} variant="outline">
            אמבולנס
          </Button>
          <Button onClick={() => navigate("/admin/inkind")} variant="outline">
            תרומות בעין
          </Button>
          <Button onClick={() => navigate("/admin/testimonials")} variant="outline">
            המלצות
          </Button>
          <Button onClick={() => navigate("/admin/moments")} variant="outline">
            רגעים
          </Button>
          <Button onClick={() => navigate("/admin/newsletters")} variant="outline">
            ניוזלטרים
          </Button>
          <Button onClick={() => navigate("/admin/documents")} variant="outline">
            מסמכים
          </Button>
          <Button onClick={() => navigate("/admin/memory")} variant="outline">
            מסע זיכרון
          </Button>
          <Button onClick={() => navigate("/admin/audit-logs")} variant="outline">
            יומני ביקורת
          </Button>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkIcon className="h-5 w-5" />
                מדריך חיבור Zapier
              </CardTitle>
              <CardDescription>
                כיצד לחבר את המערכת ל-Zapier
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p className="font-semibold">שלבי החיבור:</p>
                <ol className="list-decimal list-inside space-y-2 mr-4">
                  <li>היכנס ל-<a href="https://zapier.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">Zapier.com</a></li>
                  <li>צור Zap חדש עם Webhook כטריגר</li>
                  <li>בחר "Catch Hook" והעתק את ה-Webhook URL</li>
                  <li>הדבק את ה-URL למטה והפעל את ההגדרה</li>
                  <li>לחץ על "שלח בדיקה" לוודא שהחיבור עובד</li>
                  <li>המשך בהגדרת ה-Action ב-Zap (למשל: שליחה לתוכנת הנהלת חשבונות)</li>
                </ol>
              </div>
            </CardContent>
          </Card>

          {settings.map((setting) => (
            <Card key={setting.id}>
              <CardHeader>
                <CardTitle>{setting.description}</CardTitle>
                <CardDescription>
                  מפתח: {setting.setting_key}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`webhook-${setting.id}`}>Webhook URL</Label>
                  <Input
                    id={`webhook-${setting.id}`}
                    value={setting.webhook_url}
                    onChange={(e) => {
                      const updated = settings.map((s) =>
                        s.id === setting.id ? { ...s, webhook_url: e.target.value } : s
                      );
                      setSettings(updated);
                    }}
                    placeholder="https://hooks.zapier.com/hooks/catch/..."
                    dir="ltr"
                  />
                </div>

                <div className="flex items-center space-x-2 space-x-reverse">
                  <Switch
                    id={`active-${setting.id}`}
                    checked={setting.is_active}
                    onCheckedChange={(checked) => {
                      const updated = settings.map((s) =>
                        s.id === setting.id ? { ...s, is_active: checked } : s
                      );
                      setSettings(updated);
                    }}
                  />
                  <Label htmlFor={`active-${setting.id}`}>
                    {setting.is_active ? "פעיל" : "לא פעיל"}
                  </Label>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleSave(setting)}
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                        שומר...
                      </>
                    ) : (
                      "שמור הגדרות"
                    )}
                  </Button>

                  <Button
                    onClick={() => handleTest(setting.webhook_url)}
                    disabled={testing || !setting.webhook_url}
                    variant="outline"
                  >
                    {testing ? (
                      <>
                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                        שולח...
                      </>
                    ) : (
                      <>
                        <Send className="ml-2 h-4 w-4" />
                        שלח בדיקה
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminZapier;
