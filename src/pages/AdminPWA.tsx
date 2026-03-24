import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Smartphone, Download, Settings, Image, RefreshCw, CheckCircle, Apple, Tablet, Lock, Key, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AdminNavigation } from '@/components/AdminNavigation';

export default function AdminPWA() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [currentCode, setCurrentCode] = useState('');
  const [newCode, setNewCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [savingCode, setSavingCode] = useState(false);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
    }
  };

  const fetchCurrentCode = async () => {
    try {
      const { data, error } = await supabase
        .from('pwa_settings')
        .select('setting_value')
        .eq('setting_key', 'install_code')
        .single();
      
      if (error) throw error;
      if (data) {
        setCurrentCode(data.setting_value);
      }
    } catch (error) {
      console.error('Error fetching install code:', error);
    }
  };

  const handleUpdateCode = async () => {
    if (!newCode.trim()) {
      toast({
        title: 'שגיאה',
        description: 'יש להזין קוד חדש',
        variant: 'destructive',
      });
      return;
    }

    setSavingCode(true);
    try {
      const { error } = await supabase
        .from('pwa_settings')
        .update({ setting_value: newCode.trim(), updated_at: new Date().toISOString() })
        .eq('setting_key', 'install_code');
      
      if (error) throw error;
      
      setCurrentCode(newCode.trim());
      setNewCode('');
      toast({
        title: 'קוד הגישה עודכן',
        description: 'הקוד החדש פעיל מיידית',
      });
    } catch (error) {
      console.error('Error updating code:', error);
      toast({
        title: 'שגיאה',
        description: 'לא הצלחנו לעדכן את הקוד',
        variant: 'destructive',
      });
    } finally {
      setSavingCode(false);
    }
  };

  useEffect(() => {
    checkAuth();
    fetchCurrentCode();
  }, []);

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
    name: 'עמותת משעול החיים 580767721',
    short_name: 'משעול החיים',
    description: 'מערכת התומכת ומלווה חולים הנוטים למות ובני משפחתם',
    theme_color: '#1aa3b4',
    background_color: '#ffffff',
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'הועתק!',
      description: 'הקישור הועתק ללוח',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8" dir="rtl">
      <div className="max-w-6xl mx-auto">
        {/* Main Header Banner */}
        <div className="text-center bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl p-6 mb-8 border-2 border-primary/30">
          <h1 className="text-3xl font-bold text-primary mb-2">משעול החיים - נותנים כבוד לחיים</h1>
          <p className="text-lg text-foreground font-medium">יישומון זה מיועד לצוותים התומכים ולמתנדבי העמותה</p>
          <p className="text-sm text-muted-foreground mt-1">הוראות ההפעלה בהמשך העמוד</p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <Smartphone className="h-7 w-7 text-primary" />
              ניהול אפליקציית PWA
            </h2>
            <p className="text-muted-foreground">
              ניהול הגדרות, אייקונים והוראות התקנה לצוות
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate('/staff/portal')}>
            <ArrowRight className="h-4 w-4 ml-2" />
            חזרה לפורטל
          </Button>
        </div>

        {/* Installation Instructions for Staff */}
        <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-background">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Download className="h-6 w-6 text-primary" />
              הוראות התקנת האפליקציה לצוות
            </CardTitle>
            <CardDescription className="text-base">
              שתפו את ההוראות האלה עם הצוות להתקנת האפליקציה על הטלפון
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-4 bg-white rounded-lg border">
              <p className="font-semibold mb-2">קישור להתקנה:</p>
              <div className="flex gap-2 items-center">
                <code className="bg-muted px-3 py-2 rounded text-sm flex-1 overflow-x-auto">
                  https://wol.org.il/install
                </code>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => copyToClipboard('https://wol.org.il/install')}
                >
                  העתק
                </Button>
              </div>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {/* iPhone Instructions */}
              <AccordionItem value="iphone" className="border rounded-lg mb-3 overflow-hidden">
                <AccordionTrigger className="px-4 py-3 bg-gray-100 hover:bg-gray-200 data-[state=open]:bg-primary/10">
                  <div className="flex items-center gap-3">
                    <Apple className="h-6 w-6" />
                    <span className="font-bold text-lg">התקנה באייפון (iPhone)</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 py-4 bg-white">
                  <ol className="space-y-4 list-none">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</span>
                      <div>
                        <p className="font-semibold">פתחו את דפדפן Safari</p>
                        <p className="text-muted-foreground text-sm">חובה להשתמש בדפדפן Safari - לא יעבוד ב-Chrome או דפדפנים אחרים</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</span>
                      <div>
                        <p className="font-semibold">גלשו לכתובת: wol.org.il/install</p>
                        <p className="text-muted-foreground text-sm">או לחצו על הקישור ששלחנו לכם</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</span>
                      <div>
                        <p className="font-semibold">לחצו על כפתור השיתוף (Share)</p>
                        <p className="text-muted-foreground text-sm">נמצא בתחתית המסך - ריבוע עם חץ למעלה ⬆️</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">4</span>
                      <div>
                        <p className="font-semibold">גללו למטה ובחרו "הוסף למסך הבית" (Add to Home Screen)</p>
                        <p className="text-muted-foreground text-sm">אם לא רואים את האפשרות, גללו ימינה בתפריט</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">5</span>
                      <div>
                        <p className="font-semibold">לחצו "הוסף" (Add) בפינה הימנית העליונה</p>
                        <p className="text-muted-foreground text-sm">האפליקציה תופיע במסך הבית שלכם!</p>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>שימו לב:</strong> אם אין לכם את הכפתור "הוסף למסך הבית", ודאו שאתם בדפדפן Safari ולא בדפדפן אחר.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Android Instructions */}
              <AccordionItem value="android" className="border rounded-lg overflow-hidden">
                <AccordionTrigger className="px-4 py-3 bg-gray-100 hover:bg-gray-200 data-[state=open]:bg-primary/10">
                  <div className="flex items-center gap-3">
                    <Tablet className="h-6 w-6" />
                    <span className="font-bold text-lg">התקנה באנדרואיד (Android)</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 py-4 bg-white">
                  <ol className="space-y-4 list-none">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">1</span>
                      <div>
                        <p className="font-semibold">פתחו את דפדפן Chrome</p>
                        <p className="text-muted-foreground text-sm">מומלץ להשתמש ב-Google Chrome לחוויה הטובה ביותר</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">2</span>
                      <div>
                        <p className="font-semibold">גלשו לכתובת: wol.org.il/install</p>
                        <p className="text-muted-foreground text-sm">או לחצו על הקישור ששלחנו לכם</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">3</span>
                      <div>
                        <p className="font-semibold">לחצו על שלוש הנקודות בפינה הימנית העליונה ⋮</p>
                        <p className="text-muted-foreground text-sm">זהו תפריט ההגדרות של הדפדפן</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">4</span>
                      <div>
                        <p className="font-semibold">בחרו "התקן אפליקציה" או "הוסף למסך הבית"</p>
                        <p className="text-muted-foreground text-sm">ייתכן שתראו הודעה קופצת להתקנה - לחצו עליה</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">5</span>
                      <div>
                        <p className="font-semibold">אשרו את ההתקנה</p>
                        <p className="text-muted-foreground text-sm">האפליקציה תופיע במגירת האפליקציות ובמסך הבית!</p>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      <strong>טיפ:</strong> במכשירי Samsung, האפשרות נקראת "הוסף לדף הבית". במכשירים אחרים ייתכנו שמות שונים במעט.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 flex gap-3">
              <Button 
                onClick={() => {
                  const text = `הוראות התקנת אפליקציית משעול החיים:

📱 לאייפון (Safari):
1. פתחו Safari וגלשו ל: wol.org.il/install
2. לחצו על כפתור השיתוף (ריבוע עם חץ למעלה)
3. בחרו "הוסף למסך הבית"
4. לחצו "הוסף"

📱 לאנדרואיד (Chrome):
1. פתחו Chrome וגלשו ל: wol.org.il/install
2. לחצו על ⋮ (שלוש נקודות)
3. בחרו "התקן אפליקציה" / "הוסף למסך הבית"
4. אשרו את ההתקנה

בהצלחה! 💜`;
                  copyToClipboard(text);
                }}
                className="flex-1"
              >
                <Download className="h-4 w-4 ml-2" />
                העתק הוראות לשליחה בוואטסאפ
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open('/install', '_blank')}
              >
                צפייה בדף התקנה
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Access Code Management */}
        <Card className="mb-6 border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-background">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Lock className="h-6 w-6 text-orange-600" />
              ניהול קוד גישה להתקנה
            </CardTitle>
            <CardDescription className="text-base">
              קוד זה נדרש מהצוות לפני צפייה בהוראות ההתקנה
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="flex-1">
                <label className="text-sm font-medium block mb-1">קוד גישה נוכחי:</label>
                <div className="flex items-center gap-2">
                  <Input
                    type={showCode ? 'text' : 'password'}
                    value={currentCode}
                    readOnly
                    className="text-xl tracking-widest font-mono max-w-[150px]"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCode(!showCode)}
                  >
                    {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(currentCode)}
                  >
                    העתק
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-white rounded-lg border">
              <label className="text-sm font-medium block mb-2">שינוי קוד גישה:</label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="הזן קוד חדש"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="text-lg tracking-widest font-mono max-w-[200px]"
                  maxLength={10}
                />
                <Button
                  onClick={handleUpdateCode}
                  disabled={savingCode || !newCode.trim()}
                >
                  <Key className="h-4 w-4 ml-2" />
                  {savingCode ? 'שומר...' : 'עדכן קוד'}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                הקוד ישתנה מיידית. שתפו את הקוד החדש עם הצוות.
              </p>
            </div>
          </CardContent>
        </Card>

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
                <span className="text-sm font-medium">תמיכה ב-Offline</span>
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
                <Download className="h-4 w-4 ml-2" />
                צפייה בדף התקנה
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => window.open('/manifest.webmanifest', '_blank')}
              >
                <Settings className="h-4 w-4 ml-2" />
                צפייה ב-Manifest
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.getRegistrations().then(registrations => {
                      registrations.forEach(registration => registration.unregister());
                      caches.keys().then(names => {
                        names.forEach(name => caches.delete(name));
                      });
                      toast({ 
                        title: 'Cache נוקה בהצלחה',
                        description: 'רענן את הדף כדי לראות שינויים'
                      });
                    });
                  }
                }}
              >
                <RefreshCw className="h-4 w-4 ml-2" />
                ניקוי Cache מלא ורענון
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
              העלאת אייקונים חדשים לאפליקציה
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold">אייקון 192x192</h3>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <img 
                    src={`/icons/icon-192x192.png?v=${Date.now()}`}
                    alt="אייקון 192x192 נוכחי" 
                    className="w-24 h-24 mx-auto mb-3 object-contain"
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
                    <Image className="h-4 w-4 ml-2" />
                    בחר קובץ
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">אייקון 512x512</h3>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <img 
                    src={`/icons/icon-512x512.png?v=${Date.now()}`}
                    alt="אייקון 512x512 נוכחי" 
                    className="w-24 h-24 mx-auto mb-3 object-contain"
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
                    <Image className="h-4 w-4 ml-2" />
                    בחר קובץ
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                <strong>לאחר החלפת אייקונים:</strong>
              </p>
              <ol className="text-sm text-blue-800 dark:text-blue-200 list-decimal list-inside space-y-1">
                <li>לחץ על "ניקוי Cache מלא ורענון" למעלה</li>
                <li>רענן את הדף</li>
                <li>אם עדיין לא רואה את האייקונים החדשים, נקה את ה-cache של הדפדפן ידנית</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}