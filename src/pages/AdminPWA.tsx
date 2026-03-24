import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Smartphone, Download, Settings, Image, RefreshCw, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export default function AdminPWA() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
    }
  };

  useState(() => {
    checkAuth();
  });

  const handleIconUpload = async (iconSize: '192' | '512', file: File) => {
    try {
      setLoading(true);
      
      const fileName = `icon-${iconSize}x${iconSize}.png`;
      const { error } = await supabase.storage
        .from('wish-documents')
        .upload(`pwa-icons/${fileName}`, file, {
          upsert: true,
          contentType: 'image/png'
        });

      if (error) throw error;

      toast({
        title: 'אייקון עודכן בהצלחה',
        description: `אייקון ${iconSize}x${iconSize} עודכן. יש לעדכן את הקובץ בתיקיית public/icons/`,
      });
    } catch (error) {
      console.error('Error uploading icon:', error);
      toast({
        title: 'שגיאה',
        description: 'לא הצלחנו להעלות את האייקון',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const pwaManifest = {
    name: 'אולי היום - משעול החיים',
    short_name: 'משעול החיים',
    description: 'מערכת משאלות, ליווי ותמיכה לחולים פליאטיביים בישראל',
    theme_color: '#1aa3b4',
    background_color: '#ffffff',
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <Smartphone className="h-8 w-8 text-primary" />
              ניהול אפליקציית PWA
            </h1>
            <p className="text-muted-foreground">
              ניהול הגדרות, אייקונים וסטטיסטיקות האפליקציה
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate('/admin/moments')}>
            חזרה לניהול
            <ArrowRight className="h-4 w-4 mr-2" />
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-6">
          {/* PWA Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                סטטוס PWA
              </CardTitle>
              <CardDescription>מצב האפליקציה והגדרותיה</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">PWA פעיל</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Service Worker</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Manifest</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Offline Support</span>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                פעולות מהירות
              </CardTitle>
              <CardDescription>ניהול האפליקציה</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => window.open('/install', '_blank')}
              >
                <Download className="h-4 w-4 me-2" />
                צפייה בדף התקנה
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => window.open('/manifest.webmanifest', '_blank')}
              >
                <Settings className="h-4 w-4 me-2" />
                צפייה ב-Manifest
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.getRegistrations().then(registrations => {
                      registrations.forEach(registration => registration.unregister());
                      toast({ title: 'Service Worker נוקה בהצלחה' });
                    });
                  }
                }}
              >
                <RefreshCw className="h-4 w-4 me-2" />
                ניקוי Service Worker Cache
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Manifest Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>הגדרות Manifest</CardTitle>
            <CardDescription>מידע על הגדרות האפליקציה (קריאה בלבד)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">שם מלא</label>
                <p className="text-sm text-muted-foreground mt-1">{pwaManifest.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium">שם קצר</label>
                <p className="text-sm text-muted-foreground mt-1">{pwaManifest.short_name}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">תיאור</label>
                <p className="text-sm text-muted-foreground mt-1">{pwaManifest.description}</p>
              </div>
              <div>
                <label className="text-sm font-medium">צבע ראשי</label>
                <div className="flex items-center gap-2 mt-1">
                  <div 
                    className="w-6 h-6 rounded border" 
                    style={{ backgroundColor: pwaManifest.theme_color }}
                  />
                  <p className="text-sm text-muted-foreground">{pwaManifest.theme_color}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">צבע רקע</label>
                <div className="flex items-center gap-2 mt-1">
                  <div 
                    className="w-6 h-6 rounded border" 
                    style={{ backgroundColor: pwaManifest.background_color }}
                  />
                  <p className="text-sm text-muted-foreground">{pwaManifest.background_color}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Icon Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5" />
              ניהול אייקונים
            </CardTitle>
            <CardDescription>
              העלאת אייקונים חדשים לאפליקציה (יש להחליף את הקבצים ב-public/icons/ לאחר ההעלאה)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold">אייקון 192x192</h3>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <img 
                    src="/icons/icon-192x192.png" 
                    alt="Current 192x192 icon" 
                    className="w-24 h-24 mx-auto mb-3"
                  />
                  <input
                    type="file"
                    accept="image/png"
                    className="hidden"
                    id="icon-192"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleIconUpload('192', file);
                    }}
                    disabled={loading}
                  />
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('icon-192')?.click()}
                    disabled={loading}
                  >
                    <Image className="h-4 w-4 me-2" />
                    בחר קובץ
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">אייקון 512x512</h3>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <img 
                    src="/icons/icon-512x512.png" 
                    alt="Current 512x512 icon" 
                    className="w-24 h-24 mx-auto mb-3"
                  />
                  <input
                    type="file"
                    accept="image/png"
                    className="hidden"
                    id="icon-512"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleIconUpload('512', file);
                    }}
                    disabled={loading}
                  />
                  <Button
                    variant="outline"
                    onClick={() => document.getElementById('icon-512')?.click()}
                    disabled={loading}
                  >
                    <Image className="h-4 w-4 me-2" />
                    בחר קובץ
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>הערה:</strong> לאחר העלאת אייקונים חדשים, יש להחליף ידנית את הקבצים בתיקייה 
                <code className="mx-1 px-2 py-1 bg-blue-100 dark:bg-blue-900 rounded">public/icons/</code>
                ולבנות מחדש את האפליקציה כדי שהשינויים ייכנסו לתוקף.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
