import { useState, useEffect } from 'react';
import { Download, Check, Smartphone, Share2, Menu, Plus, Chrome, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { QRCodeSVG } from 'qrcode.react';
import logoHebrew from '@/assets/logo-purple.png';
import logoEnglish from '@/assets/logo-english.png';
import logoIcon from '@/assets/logo-icon.png';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function Install() {
  const { t, language, dir } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      toast({
        title: language === 'en' ? 'Already Installed' : 'כבר מותקן',
        description: language === 'en' 
          ? 'The app is already installed or not available for installation on this device.' 
          : 'האפליקציה כבר מותקנת או לא זמינה להתקנה במכשיר זה.',
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setIsInstalled(true);
      toast({
        title: t.home.installSuccess,
        description: language === 'en' 
          ? 'You can now access the app from your home screen.' 
          : 'כעת תוכלו לגשת לאפליקציה ממסך הבית שלכם.',
      });
    }

    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10 py-12 px-4" dir={dir}>
      <div className="container max-w-4xl mx-auto">
        <Card className="shadow-2xl">
          <CardContent className="pt-8">
            <div className="text-center mb-8">
              <img 
                src={language === 'en' ? logoEnglish : logoHebrew} 
                alt="Walk of Life Foundation" 
                className="h-24 mx-auto mb-6"
              />
              <h1 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                <Smartphone className="h-8 w-8 text-primary" />
                {t.home.installTitle}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t.home.installDescription}
              </p>
            </div>

            {!isInstalled && deferredPrompt && (
              <div className="flex flex-col items-center gap-4 mb-8">
                <Button 
                  size="lg" 
                  onClick={handleInstallClick}
                  className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all animate-pulse hover:animate-none"
                >
                  <Download className="h-6 w-6 me-2" />
                  {t.home.installButton}
                </Button>
                <ShareAppDialog />
              </div>
            )}

            {isInstalled && (
              <div className="flex flex-col items-center gap-4 mb-8">
                <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-lg px-6 py-4 flex items-center gap-3">
                  <Check className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                    {t.home.installSuccess}
                  </span>
                </div>
                <ShareAppDialog />
              </div>
            )}

            {/* QR Code Section */}
            <div className="flex flex-col items-center p-6 mb-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border-2 border-primary/20">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <QrCode className="h-6 w-6 text-primary" />
                {language === 'en' ? 'Scan to Install' : 'סרוק להתקנה מהירה'}
              </h3>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <QRCodeSVG 
                  value={window.location.origin}
                  size={256} 
                  level="H"
                  fgColor="#7C3AED"
                  bgColor="#FFFFFF"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center font-medium">
                {language === 'en' 
                  ? 'Scan with your phone camera to install the app' 
                  : 'סרוק עם מצלמת הטלפון כדי להתקין את האפליקציה'}
              </p>
            </div>

            <div className="space-y-8 mb-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">
                  {language === 'en' ? 'How to Install?' : 'איך להתקין?'}
                </h2>
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'Follow the simple steps below based on your device' 
                    : 'עקוב אחרי השלבים הפשוטים לפי המכשיר שלך'}
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Android Instructions */}
                <Card className="border-2 border-green-500/20 bg-gradient-to-br from-green-50 to-white">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-green-500 p-3 rounded-full">
                        <Smartphone className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-green-700">
                        {language === 'en' ? 'Android' : 'אנדרואיד'}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                          1
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Open Chrome Browser' : 'פתח דפדפן Chrome'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Navigate to this site using Chrome on your Android device' 
                              : 'היכנס לאתר הזה דרך Chrome במכשיר האנדרואיד'}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-xs text-green-600">
                            <Chrome className="h-4 w-4" />
                            <span>wol.org.il/install</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                          2
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Click "Install" Button' : 'לחץ על "התקן עכשיו"'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Tap the green "Install Now" button that appears' 
                              : 'לחץ על הכפתור הירוק "התקן עכשיו" שמופיע'}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                            <Download className="h-3 w-3" />
                            {language === 'en' ? 'Install Now' : 'התקן עכשיו'}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                          3
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Confirm Installation' : 'אשר את ההתקנה'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Click "Install" in the popup dialog that appears' 
                              : 'לחץ על "התקן" בחלון הקופץ שמופיע'}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                          ✓
                        </div>
                        <div>
                          <p className="font-semibold mb-1 text-green-700">
                            {language === 'en' ? 'Done!' : 'סיימת!'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'The app icon will appear on your home screen' 
                              : 'האפליקציה תופיע במסך הבית שלך'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* iPhone Instructions */}
                <Card className="border-2 border-blue-500/20 bg-gradient-to-br from-blue-50 to-white">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-blue-500 p-3 rounded-full">
                        <Smartphone className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-blue-700">
                        {language === 'en' ? 'iPhone (iOS)' : 'אייפון (iOS)'}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          1
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Open Safari Browser' : 'פתח דפדפן Safari'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Must use Safari! Other browsers won\'t work' 
                              : 'חובה Safari! דפדפנים אחרים לא יעבדו'}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-xs text-blue-600">
                            <Chrome className="h-4 w-4" />
                            <span>wol.org.il/install</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          2
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Tap Share Button' : 'לחץ על כפתור השיתוף'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Click the share button (square with arrow up) at the bottom' 
                              : 'לחץ על כפתור השיתוף (ריבוע עם חץ למעלה) בתחתית'}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                            <Share2 className="h-3 w-3" />
                            {language === 'en' ? 'Share' : 'שיתוף'}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          3
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Add to Home Screen' : 'הוסף למסך הבית'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Scroll down and tap "Add to Home Screen"' 
                              : 'גלול למטה ולחץ על "הוסף למסך הבית"'}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                            <Plus className="h-3 w-3" />
                            {language === 'en' ? 'Add to Home Screen' : 'הוסף למסך הבית'}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          4
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {language === 'en' ? 'Confirm' : 'אשר'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'Tap "Add" in the top right corner' 
                              : 'לחץ על "הוסף" בפינה הימנית העליונה'}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                          ✓
                        </div>
                        <div>
                          <p className="font-semibold mb-1 text-blue-700">
                            {language === 'en' ? 'Done!' : 'סיימת!'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' 
                              ? 'The app icon will appear on your home screen' 
                              : 'האפליקציה תופיע במסך הבית שלך'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 text-center">
              <p className="text-sm text-muted-foreground">
                {language === 'en' 
                  ? 'The app works offline and provides a native app-like experience on your device.' 
                  : 'האפליקציה עובדת גם ללא חיבור לאינטרנט ומספקת חוויית שימוש כמו אפליקציה אמיתית.'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
