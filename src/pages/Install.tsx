import { useState, useEffect } from 'react';
import { Download, Check, Smartphone, Share2, Menu, Plus, Chrome, QrCode, Play, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';
import { ShareAppDialog } from '@/components/ShareAppDialog';
import { QRCodeSVG } from 'qrcode.react';
import { supabase } from '@/integrations/supabase/client';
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
  const [androidSteps, setAndroidSteps] = useState([false, false, false]);
  const [iosSteps, setIosSteps] = useState([false, false, false, false]);
  const [showSafariGuide, setShowSafariGuide] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isSafari, setIsSafari] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Always use production domain for sharing and QR codes
  const appUrl = 'https://wol.org.il';
  const installPageUrl = `${appUrl}/install`;

  // Check if already verified from sessionStorage
  useEffect(() => {
    const verified = sessionStorage.getItem('pwa_install_verified');
    if (verified === 'true') {
      setIsVerified(true);
    }
  }, []);

  const handleVerifyCode = async () => {
    if (!accessCode.trim()) {
      toast({
        title: language === 'en' ? 'Enter Code' : 'הזן קוד',
        description: language === 'en' ? 'Please enter the access code' : 'נא להזין את קוד הגישה',
        variant: 'destructive',
      });
      return;
    }

    setIsVerifying(true);
    try {
      const { data, error } = await supabase.rpc('verify_pwa_install_code', { code: accessCode.trim() });
      
      if (error) throw error;
      
      if (data) {
        setIsVerified(true);
        sessionStorage.setItem('pwa_install_verified', 'true');
        toast({
          title: language === 'en' ? 'Access Granted' : 'הגישה אושרה',
          description: language === 'en' ? 'You can now view installation instructions' : 'כעת ניתן לצפות בהוראות ההתקנה',
        });
      } else {
        toast({
          title: language === 'en' ? 'Invalid Code' : 'קוד שגוי',
          description: language === 'en' ? 'The code you entered is incorrect' : 'הקוד שהזנת אינו נכון',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error verifying code:', error);
      toast({
        title: language === 'en' ? 'Error' : 'שגיאה',
        description: language === 'en' ? 'Failed to verify code' : 'שגיאה באימות הקוד',
        variant: 'destructive',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  useEffect(() => {
    const ua = navigator.userAgent;
    
    // Detect iOS device
    const isIOSDevice = /iPad|iPhone|iPod/.test(ua) || 
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);
    
    // Better Safari detection for iOS
    // On iOS, all browsers include "Safari" in UA, but:
    // - Chrome iOS has "CriOS"
    // - Firefox iOS has "FxiOS"
    // - Edge iOS has "EdgiOS"
    // - Opera iOS has "OPiOS"
    // - Real Safari doesn't have any of these
    const isNotRealSafari = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\//.test(ua);
    const hasSafariUA = /Safari/.test(ua);
    const isSafariBrowser = hasSafariUA && !isNotRealSafari && !/Chrome|Chromium/.test(ua);
    setIsSafari(isSafariBrowser);
    
    // Debug logging
    console.log('Browser Detection:', { 
      userAgent: ua,
      isIOS: isIOSDevice, 
      isSafari: isSafariBrowser,
      isNotRealSafari,
      hasSafariUA
    });
    
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    } else if (isIOSDevice && isSafariBrowser) {
      // Auto-show Safari guide for iOS Safari users after a short delay
      const timer = setTimeout(() => {
        setShowSafariGuide(true);
      }, 1500);
      return () => clearTimeout(timer);
    }

    // Listen for install prompt (Android/Chrome)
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

  // If not verified, show access code form
  if (!isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10 py-8 px-4 flex items-center justify-center" dir={dir} style={{ minHeight: '-webkit-fill-available' }}>
        <Card className="w-full max-w-md shadow-2xl">
          <CardContent className="pt-8">
            <div className="text-center mb-6">
              <img 
                src={language === 'en' ? logoEnglish : logoHebrew} 
                alt="Walk of Life Foundation" 
                className="h-20 mx-auto mb-4"
              />
              <Lock className="h-12 w-12 mx-auto mb-3 text-primary" />
              <h1 className="text-2xl font-bold mb-2">
                {language === 'ar' ? 'تثبيت تطبيق الجمعية' : 
                 language === 'fr' ? "Installation de l'application" : 
                 language === 'en' ? 'Install Foundation App' : 
                 language === 'ru' ? 'Установка приложения' :
                 'התקנת אפליקציית העמותה'}
              </h1>
              <p className="text-muted-foreground text-sm">
                {language === 'ar' ? 'لفريق العمل والمتطوعين' : 
                 language === 'fr' ? 'Pour le personnel et les bénévoles' : 
                 language === 'en' ? 'For staff and volunteers' : 
                 language === 'ru' ? 'Для сотрудников и волонтеров' :
                 'לצוות ולמתנדבים'}
              </p>
            </div>
            
            {/* Instructions Box */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">?</span>
                {language === 'ar' ? 'كيفية الدخول' : 
                 language === 'fr' ? 'Comment accéder' : 
                 language === 'en' ? 'How to Enter' : 
                 language === 'ru' ? 'Как войти' :
                 'איך נכנסים?'}
              </h3>
              <ol className="text-sm space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="bg-primary/20 text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                  <span>
                    {language === 'ar' ? 'احصل على رمز الدخول من مكتب الجمعية أو المنسق' : 
                     language === 'fr' ? "Obtenez le code d'accès du bureau ou du coordinateur" : 
                     language === 'en' ? 'Get the access code from the office or your coordinator' : 
                     language === 'ru' ? 'Получите код доступа в офисе или у координатора' :
                     'קבלו את קוד הגישה מהמשרד או מהרכז שלכם'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary/20 text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                  <span>
                    {language === 'ar' ? 'أدخل الرمز في الحقل أدناه واضغط "تأكيد"' : 
                     language === 'fr' ? 'Entrez le code ci-dessous et appuyez sur "Confirmer"' : 
                     language === 'en' ? 'Enter the code below and tap "Confirm"' : 
                     language === 'ru' ? 'Введите код ниже и нажмите "Подтвердить"' :
                     'הזינו את הקוד בשדה למטה ולחצו "אשר"'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary/20 text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</span>
                  <span>
                    {language === 'ar' ? 'اتبع التعليمات لتثبيت التطبيق على جهازك' : 
                     language === 'fr' ? "Suivez les instructions pour installer l'app" : 
                     language === 'en' ? 'Follow the instructions to install the app on your device' : 
                     language === 'ru' ? 'Следуйте инструкциям для установки приложения' :
                     'עקבו אחר ההוראות להתקנת האפליקציה במכשיר שלכם'}
                  </span>
                </li>
              </ol>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-center">
                  {language === 'ar' ? 'أدخل رمز الدخول:' : 
                   language === 'fr' ? "Entrez le code d'accès:" : 
                   language === 'en' ? 'Enter access code:' : 
                   language === 'ru' ? 'Введите код доступа:' :
                   'הזינו קוד גישה:'}
                </label>
                <Input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder={language === 'ar' ? '• • • • • •' : 
                               language === 'fr' ? '• • • • • •' : 
                               language === 'en' ? '• • • • • •' : 
                               language === 'ru' ? '• • • • • •' :
                               '• • • • • •'}
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleVerifyCode()}
                  className="text-center text-2xl tracking-widest h-14 font-mono"
                  maxLength={10}
                />
              </div>
              <Button 
                onClick={handleVerifyCode}
                disabled={isVerifying}
                className="w-full h-12 text-lg font-bold"
              >
                {isVerifying ? (
                  language === 'ar' ? 'جاري التحقق...' : 
                  language === 'fr' ? 'Vérification...' : 
                  language === 'en' ? 'Verifying...' : 
                  language === 'ru' ? 'Проверка...' :
                  'מאמת...'
                ) : (
                  language === 'ar' ? 'تأكيد والمتابعة' : 
                  language === 'fr' ? 'Confirmer et continuer' : 
                  language === 'en' ? 'Confirm & Continue' : 
                  language === 'ru' ? 'Подтвердить и продолжить' :
                  'אשר והמשך'
                )}
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-2">
                {language === 'ar' ? 'لم تحصل على الرمز؟ تواصل معنا:' : 
                 language === 'fr' ? "Vous n'avez pas le code? Contactez-nous:" : 
                 language === 'en' ? "Don't have the code? Contact us:" : 
                 language === 'ru' ? 'Нет кода? Свяжитесь с нами:' :
                 'אין לכם קוד? צרו קשר:'}
              </p>
              <div className="flex flex-col items-center gap-1 text-sm">
                <a href="tel:+972515585368" className="text-primary hover:underline font-medium">
                  +972-51-558-5368
                </a>
                <a href="mailto:office@wol.org.il" className="text-primary hover:underline">
                  office@wol.org.il
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10 py-8 px-4 pb-safe" dir={dir} style={{ minHeight: '-webkit-fill-available' }}>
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
              
              {/* iOS Detection Banner - Safari users */}
              {isIOS && isSafari && !isInstalled && (
                <div className="mt-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-xl shadow-lg animate-scale-in">
                  <div className="flex items-center justify-center gap-3">
                    <Smartphone className="h-6 w-6 animate-bounce" />
                    <span className="font-bold text-lg">
                      {language === 'ar' ? 'تم اكتشاف جهاز iPhone!' : language === 'fr' ? 'iPhone détecté!' : (language === 'en' ? 'iPhone Detected!' : 'זוהה iPhone!')}
                    </span>
                  </div>
                  <p className="text-center mt-2 text-blue-100">
                    {language === 'ar' 
                      ? 'اضغط على الزر أدناه لرؤية كيفية التثبيت'
                      : language === 'fr'
                      ? 'Appuyez sur le bouton ci-dessous pour voir comment installer'
                      : language === 'en' 
                      ? 'Tap the button below to see how to install' 
                      : 'לחץ על הכפתור למטה לראות איך להתקין'}
                  </p>
                </div>
              )}
              
              {/* iOS Warning - Not Safari */}
              {isIOS && !isSafari && !isInstalled && (
                <div className="mt-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4 rounded-xl shadow-lg animate-scale-in">
                  <div className="flex items-center justify-center gap-3">
                    <svg className="h-8 w-8 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="font-bold text-xl">
                      {language === 'ar' ? '⚠️ يجب استخدام Safari!' : language === 'fr' ? '⚠️ Utilisez Safari!' : (language === 'en' ? '⚠️ Safari Required!' : '⚠️ נדרש Safari!')}
                    </span>
                  </div>
                  <p className="text-center mt-3 text-lg font-medium">
                    {language === 'ar' 
                      ? 'لتثبيت التطبيق على iPhone، يجب فتح هذه الصفحة في متصفح Safari'
                      : language === 'fr'
                      ? "Pour installer l'app sur iPhone, ouvrez cette page dans Safari"
                      : language === 'en' 
                      ? 'To install the app on iPhone, you must open this page in Safari browser' 
                      : 'כדי להתקין את האפליקציה באייפון, יש לפתוח דף זה בדפדפן Safari'}
                  </p>
                  <div className="mt-4 flex flex-col items-center gap-3">
                    <p className="text-sm text-orange-100">
                      {language === 'ar' ? 'كيفية الفتح في Safari:' : language === 'fr' ? 'Comment ouvrir dans Safari:' : (language === 'en' ? 'How to open in Safari:' : 'איך לפתוח ב-Safari:')}
                    </p>
                    <ol className="text-sm text-start list-decimal list-inside space-y-1 bg-white/10 p-3 rounded-lg">
                      <li>{language === 'ar' ? 'انسخ الرابط أدناه' : language === 'fr' ? 'Copiez le lien ci-dessous' : (language === 'en' ? 'Copy the link below' : 'העתק את הקישור למטה')}</li>
                      <li>{language === 'ar' ? 'افتح تطبيق Safari' : language === 'fr' ? "Ouvrez l'application Safari" : (language === 'en' ? 'Open Safari app' : 'פתח את אפליקציית Safari')}</li>
                      <li>{language === 'ar' ? 'الصق الرابط في شريط العنوان' : language === 'fr' ? "Collez le lien dans la barre d'adresse" : (language === 'en' ? 'Paste the link in the address bar' : 'הדבק את הקישור בשורת הכתובת')}</li>
                    </ol>
                    <Button
                      onClick={async () => {
                        try {
                          // Try modern clipboard API first
                          if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(installPageUrl);
                          } else {
                            // Fallback for iOS Safari
                            const textArea = document.createElement('textarea');
                            textArea.value = installPageUrl;
                            textArea.style.position = 'fixed';
                            textArea.style.left = '-9999px';
                            textArea.style.top = '0';
                            document.body.appendChild(textArea);
                            textArea.focus();
                            textArea.select();
                            document.execCommand('copy');
                            document.body.removeChild(textArea);
                          }
                          toast({
                            title: language === 'ar' ? 'تم النسخ!' : language === 'fr' ? 'Copié!' : (language === 'en' ? 'Copied!' : 'הועתק!'),
                            description: language === 'ar' 
                              ? 'الصق الرابط في Safari' 
                              : language === 'fr' 
                              ? 'Collez le lien dans Safari' 
                              : (language === 'en' ? 'Paste the link in Safari' : 'הדבק את הקישור ב-Safari'),
                          });
                        } catch (err) {
                          // Show the link for manual copy
                          toast({
                            title: language === 'en' ? 'Copy this link:' : 'העתק את הקישור:',
                            description: installPageUrl,
                            duration: 10000,
                          });
                        }
                      }}
                      className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-6 py-3"
                    >
                      📋 {language === 'ar' ? 'نسخ الرابط' : language === 'fr' ? 'Copier le lien' : (language === 'en' ? 'Copy Link' : 'העתק קישור')}
                    </Button>
                    <code className="text-xs bg-white/20 px-3 py-1 rounded font-mono">
                      wol.org.il/install
                    </code>
                  </div>
                </div>
              )}
            </div>

            {isInstalled ? (
              <div className="flex flex-col items-center gap-4 mb-8">
                <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-lg px-6 py-4 flex items-center gap-3">
                  <Check className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                    {t.home.installSuccess}
                  </span>
                </div>
                <ShareAppDialog />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 mb-8">
                {/* Android Install Button - Always visible */}
                <Button 
                  size="lg" 
                  onClick={() => {
                    if (deferredPrompt) {
                      // Native install available - trigger it
                      handleInstallClick();
                    } else {
                      // Scroll to Android instructions
                      const androidSection = document.getElementById('android-instructions');
                      androidSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      toast({
                        title: language === 'ar' || language === 'fr' 
                          ? (language === 'ar' ? 'اتبع تعليمات أندرويد' : 'Suivez les instructions Android')
                          : (language === 'en' ? 'Follow Android Instructions' : 'עקוב אחר הוראות אנדרואיד'),
                        description: language === 'ar'
                          ? 'استخدم Chrome لتثبيت هذا التطبيق على جهازك'
                          : language === 'fr'
                          ? 'Utilisez Chrome pour installer cette application sur votre appareil'
                          : (language === 'en' ? 'Use Chrome to install this app on your device' : 'השתמש ב-Chrome כדי להתקין את האפליקציה במכשיר'),
                      });
                    }
                  }}
                  className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <Download className="h-6 w-6 me-2" />
                  {language === 'ar' ? 'التثبيت على أندرويد' : language === 'fr' ? 'Installer sur Android' : (language === 'en' ? 'Install on Android' : 'התקן לאנדרואיד')}
                </Button>

                {/* iOS Install Button - Always visible */}
                <Button 
                  size="lg" 
                  onClick={() => {
                    const iosSection = document.getElementById('ios-instructions');
                    iosSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Show the Safari share button guide
                    setShowSafariGuide(true);
                  }}
                  className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <Smartphone className="h-6 w-6 me-2" />
                  {language === 'ar' ? 'التثبيت على آيفون' : language === 'fr' ? 'Installer sur iPhone' : (language === 'en' ? 'Install on iPhone' : 'התקן לאייפון')}
                </Button>

                {/* Safari Share Button Guide - Fixed at bottom for iOS */}
                {showSafariGuide && (
                  <div className="fixed inset-0 bg-black/70 z-50 flex flex-col justify-end animate-fade-in" onClick={() => setShowSafariGuide(false)}>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-t-3xl shadow-2xl">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-blue-600">
                          {language === 'ar' ? 'اضغط على زر المشاركة' : language === 'fr' ? 'Appuyez sur le bouton Partager' : (language === 'en' ? 'Tap the Share Button' : 'לחץ על כפתור השיתוף')}
                        </h3>
                        <button 
                          onClick={() => setShowSafariGuide(false)}
                          className="text-gray-500 hover:text-gray-700 text-2xl"
                        >
                          ✕
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-center gap-4 mb-6">
                        <div className="text-center">
                          <div className="animate-bounce">
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" className="mx-auto text-blue-500">
                              <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                              <path d="M12 3v8M8 7l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <p className="text-sm font-semibold mt-2 text-blue-600">
                            {language === 'ar' ? 'زر المشاركة' : language === 'fr' ? 'Bouton Partager' : (language === 'en' ? 'Share Button' : 'כפתור שיתוף')}
                          </p>
                        </div>
                        
                        <div className="text-4xl animate-pulse">👆</div>
                      </div>
                      
                      <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-xl mb-4">
                        <p className="text-center font-medium">
                          {language === 'ar' 
                            ? '⬇️ انظر لأسفل الشاشة في Safari - اضغط على الأيقونة المربعة مع السهم'
                            : language === 'fr'
                            ? '⬇️ Regardez en bas de Safari - Appuyez sur le carré avec la flèche'
                            : language === 'en' 
                            ? '⬇️ Look at the bottom of Safari - Tap the square with arrow icon' 
                            : '⬇️ הסתכל למטה במסך Safari - לחץ על האייקון עם הריבוע והחץ'}
                        </p>
                      </div>
                      
                      <div className="flex justify-center">
                        <div className="animate-bounce-slow">
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-blue-500">
                            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Alternative: Email instructions button */}
                <Button 
                  size="lg" 
                  onClick={() => {
                    const emailSubject = language === 'ar' 
                      ? 'تثبيت تطبيق درب الحياة'
                      : language === 'fr'
                      ? "Installer l'application Chemin de Vie"
                      : language === 'en' 
                      ? 'Install Walk of Life App' 
                      : 'התקנת אפליקציית משעול החיים';
                    const emailBody = installPageUrl;
                    window.location.href = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
                  }}
                  variant="outline"
                  className="w-full md:w-auto border-2 border-primary text-primary hover:bg-primary/10 font-semibold text-base px-6 py-4"
                >
                  {language === 'ar' ? 'أرسل رابط التثبيت بالبريد' : language === 'fr' ? "Envoyer le lien d'installation par e-mail" : (language === 'en' ? 'Email Installation Link' : 'שלח קישור התקנה במייל')}
                </Button>

                <ShareAppDialog />
              </div>
            )}

            {/* QR Code Section */}
            <div className="flex flex-col items-center p-6 mb-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border-2 border-primary/20">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <QrCode className="h-6 w-6 text-primary" />
                {language === 'ar' ? 'امسح للتثبيت السريع' : language === 'fr' ? 'Scanner pour installer rapidement' : (language === 'en' ? 'Scan to Install' : 'סרוק להתקנה מהירה')}
              </h3>
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <QRCodeSVG 
                  value={installPageUrl}
                  size={256} 
                  level="H"
                  fgColor="#7C3AED"
                  bgColor="#FFFFFF"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center font-medium">
                {language === 'ar' 
                  ? 'امسح بكاميرا هاتفك لتثبيت التطبيق'
                  : language === 'fr'
                  ? "Scannez avec l'appareil photo de votre téléphone pour installer l'application"
                  : language === 'en' 
                  ? 'Scan with your phone camera to install the app' 
                  : 'סרוק עם מצלמת הטלפון כדי להתקין את האפליקציה'}
              </p>
            </div>

            <div className="space-y-8 mb-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">
                  {language === 'ar' ? 'كيف تُثبّت التطبيق؟' : language === 'fr' ? "Comment installer ?" : (language === 'en' ? 'How to Install?' : 'איך להתקין?')}
                </h2>
                <p className="text-muted-foreground">
                  {language === 'ar' 
                    ? 'اتبع الخطوات البسيطة أدناه حسب جهازك'
                    : language === 'fr'
                    ? "Suivez les étapes simples ci-dessous selon votre appareil"
                    : language === 'en' 
                    ? 'Follow the simple steps below based on your device' 
                    : 'עקוב אחרי השלבים הפשוטים לפי המכשיר שלך'}
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Android Instructions */}
                <Card id="android-instructions" className="border-2 border-green-500/20 bg-gradient-to-br from-green-50 to-white scroll-mt-20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-green-500 p-3 rounded-full">
                        <Smartphone className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-green-700">
                        {language === 'ar' ? 'أندرويد' : language === 'fr' ? 'Android' : (language === 'en' ? 'Android' : 'אנדרואיד')}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={androidSteps[0]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...androidSteps];
                            newSteps[0] = checked as boolean;
                            setAndroidSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                            1
                          </div>
                          <div>
                            <p className="font-semibold mb-1">
                              {language === 'ar' ? 'افتح متصفح Chrome' : language === 'fr' ? 'Ouvrir le navigateur Chrome' : (language === 'en' ? 'Open Chrome Browser' : 'פתח דפדפן Chrome')}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' 
                                ? 'انتقل إلى هذا الموقع باستخدام Chrome على جهاز أندرويد الخاص بك'
                                : language === 'fr'
                                ? 'Accédez à ce site en utilisant Chrome sur votre appareil Android'
                                : language === 'en' 
                                ? 'Navigate to this site using Chrome on your Android device' 
                                : 'היכנס לאתר הזה דרך Chrome במכשיר האנדרואיד'}
                            </p>
                            <div className="mt-3 flex flex-col gap-2">
                              <a
                                href="https://play.google.com/store/apps/details?id=com.android.chrome"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-sm transition-colors"
                              >
                                <Chrome className="h-4 w-4" />
                                {language === 'ar' ? 'تنزيل Chrome' : language === 'fr' ? 'Télécharger Chrome' : (language === 'en' ? 'Download Chrome' : 'הורד Chrome')}
                              </a>
                              <a
                                href={installPageUrl}
                                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg font-semibold text-sm transition-colors"
                              >
                                wol.org.il/install
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={androidSteps[1]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...androidSteps];
                            newSteps[1] = checked as boolean;
                            setAndroidSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                            2
                          </div>
                          <div>
                            <p className="font-semibold mb-1">
                              {language === 'ar' ? 'اضغط على زر "التثبيت"' : language === 'fr' ? 'Cliquez sur "Installer"' : (language === 'en' ? 'Click "Install" Button' : 'לחץ על "התקן עכשיו"')}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' 
                                ? 'اضغط على الزر الأخضر "التثبيت الآن" الذي يظهر'
                                : language === 'fr'
                                ? 'Appuyez sur le bouton vert "Installer maintenant" qui apparaît'
                                : language === 'en' 
                                ? 'Tap the green "Install Now" button that appears' 
                                : 'לחץ על הכפתור הירוק "התקן עכשיו" שמופיע'}
                            </p>
                            <Button
                              onClick={handleInstallClick}
                              className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
                            >
                              <Download className="h-4 w-4 me-2" />
                              {language === 'ar' ? 'التثبيت الآن' : language === 'fr' ? 'Installer maintenant' : (language === 'en' ? 'Install Now' : 'התקן עכשיו')}
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={androidSteps[2]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...androidSteps];
                            newSteps[2] = checked as boolean;
                            setAndroidSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                            3
                          </div>
                          <div>
                            <p className="font-semibold mb-1">
                              {language === 'ar' ? 'تأكيد التثبيت' : language === 'fr' ? "Confirmer l'installation" : (language === 'en' ? 'Confirm Installation' : 'אשר את ההתקנה')}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' 
                                ? 'اضغط على "تثبيت" في مربع الحوار المنبثق الذي يظهر'
                                : language === 'fr'
                                ? 'Cliquez sur "Installer" dans la boîte de dialogue qui apparaît'
                                : language === 'en' 
                                ? 'Click "Install" in the popup dialog that appears' 
                                : 'לחץ על "התקן" בחלון הקופץ שמופיע'}
                            </p>
                            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-600 rounded text-xs font-semibold border border-gray-300">
                              <span>{language === 'ar' ? 'إجراء النظام' : language === 'fr' ? 'Action système' : (language === 'en' ? 'System Action' : 'פעולת מערכת')}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-5"></div>
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">
                            ✓
                          </div>
                          <div>
                            <p className="font-semibold mb-1 text-green-700">
                              {language === 'ar' ? 'تم!' : language === 'fr' ? 'Terminé!' : (language === 'en' ? 'Done!' : 'סיימת!')}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' 
                                ? 'سيظهر رمز التطبيق على شاشتك الرئيسية'
                                : language === 'fr'
                                ? "L'icône de l'application apparaîtra sur votre écran d'accueil"
                                : language === 'en' 
                                ? 'The app icon will appear on your home screen' 
                                : 'האפליקציה תופיע במסך הבית שלך'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Android Video Tutorial - Hidden until real video is available */}
                    {/* 
                    <div className="mt-6 p-4 bg-muted/30 rounded-lg border">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Play className="h-5 w-5 text-green-600" />
                        {language === 'ar' ? 'دليل الفيديو' : language === 'fr' ? 'Tutoriel vidéo' : (language === 'en' ? 'Video Tutorial' : 'מדריך וידאו')}
                      </h4>
                      <div className="aspect-video bg-black rounded-lg overflow-hidden">
                        <iframe
                          width="100%"
                          height="100%"
                          src="YOUR_REAL_ANDROID_TUTORIAL_VIDEO_URL"
                          title="Android Installation Tutorial"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                    */}
                  </CardContent>
                </Card>

                {/* iPhone Instructions */}
                <Card id="ios-instructions" className="border-2 border-blue-500/20 bg-gradient-to-br from-blue-50 to-white scroll-mt-20">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-blue-500 p-3 rounded-full">
                        <Smartphone className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-blue-700">
                        {language === 'ar' ? 'آيفون (iOS)' : language === 'fr' ? 'iPhone (iOS)' : (language === 'en' ? 'iPhone (iOS)' : 'אייפון (iOS)')}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={iosSteps[0]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...iosSteps];
                            newSteps[0] = checked as boolean;
                            setIosSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            1
                          </div>
                          <div>
                          <p className="font-semibold mb-1">
                            {language === 'ar' ? 'افتح متصفح Safari' : language === 'fr' ? 'Ouvrir le navigateur Safari' : (language === 'en' ? 'Open Safari Browser' : 'פתח דפדפן Safari')}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' 
                              ? 'يجب استخدام Safari! المتصفحات الأخرى لن تعمل'
                              : language === 'fr'
                              ? "Vous devez utiliser Safari ! Les autres navigateurs ne fonctionneront pas"
                              : language === 'en' 
                              ? 'Must use Safari! Other browsers won\'t work' 
                              : 'חובה Safari! דפדפנים אחרים לא יעבדו'}
                          </p>
                          <div className="mt-3 flex flex-col gap-2">
                            <Button
                              onClick={() => {
                                navigator.clipboard.writeText(installPageUrl);
                                toast({
                                  title: language === 'ar' ? 'تم نسخ الرابط!' : language === 'fr' ? 'Lien copié!' : (language === 'en' ? 'Link Copied!' : 'הקישור הועתק!'),
                                  description: language === 'ar' 
                                    ? 'الصق الرابط في Safari'
                                    : language === 'fr'
                                    ? 'Collez le lien dans Safari'
                                    : language === 'en' 
                                    ? 'Paste the link in Safari' 
                                    : 'הדבק את הקישור ב-Safari',
                                });
                              }}
                              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                            >
                              <Chrome className="h-4 w-4 me-2" />
                              {language === 'ar' ? 'نسخ الرابط' : language === 'fr' ? 'Copier le lien' : (language === 'en' ? 'Copy Link' : 'העתק קישור')}
                            </Button>
                            <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-mono text-center">
                              wol.org.il/install
                            </div>
                          </div>
                        </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={iosSteps[1]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...iosSteps];
                            newSteps[1] = checked as boolean;
                            setIosSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            2
                          </div>
                          <div>
                          <p className="font-semibold mb-1 text-lg">
                            {language === 'ar' ? 'מצא את כפتור השיתוף של Safari' : language === 'fr' ? 'Trouvez le bouton Partager de Safari' : (language === 'en' ? 'Find Safari Share Button' : 'מצא את כפתור השיתוף של Safari')}
                          </p>
                          
                          {/* Clear Visual Instruction Box */}
                          <div className="mt-3 p-4 bg-gradient-to-b from-blue-100 to-blue-200 rounded-xl border-2 border-blue-400 shadow-inner">
                            <p className="text-blue-800 font-bold text-center text-base mb-4">
                              {language === 'ar' ? '👀 انظر لأسفل شاشة الטלפון שלך!' : language === 'fr' ? '👀 Regardez en BAS de votre écran!' : (language === 'en' ? '👀 Look at the BOTTOM of your phone screen!' : '👀 הסתכל למטה בתחתית מסך הטלפון שלך!')}
                            </p>
                            
                            {/* Phone mockup showing Safari toolbar */}
                            <div className="bg-white rounded-2xl p-3 shadow-lg mx-auto max-w-[280px]">
                              {/* Safari URL bar mockup */}
                              <div className="bg-gray-100 rounded-lg p-2 mb-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
                                  <div className="flex-1 bg-white rounded px-2 py-1 text-xs text-gray-500">wol.org.il/install</div>
                                </div>
                              </div>
                              
                              {/* Page content placeholder */}
                              <div className="h-16 bg-gray-50 rounded mb-3"></div>
                              
                              {/* Safari Bottom Toolbar - This is where share button is */}
                              <div className="bg-gray-100 rounded-lg p-2 border-2 border-red-500 relative">
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 animate-bounce">
                                  <span className="text-2xl">👇</span>
                                </div>
                                <p className="text-red-600 font-bold text-xs text-center mb-2">
                                  {language === 'en' ? 'SAFARI TOOLBAR' : 'סרגל הכלים של Safari'}
                                </p>
                                <div className="flex justify-around items-center">
                                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">◀</div>
                                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">▶</div>
                                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center animate-pulse border-4 border-red-500 shadow-lg">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M12 2L12 15M12 2L8 6M12 2L16 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                      <path d="M4 12V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                  </div>
                                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">📖</div>
                                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-xs">⊞</div>
                                </div>
                                <p className="text-red-600 font-bold text-xs text-center mt-2 animate-pulse">
                                  ⬆️ {language === 'en' ? 'TAP HERE!' : 'לחץ כאן!'}
                                </p>
                              </div>
                            </div>
                            
                            <p className="text-blue-700 text-sm text-center mt-4 font-semibold">
                              {language === 'en' 
                                ? 'The Share button is a square with an arrow pointing UP ⬆️' 
                                : 'כפתור השיתוף הוא ריבוע עם חץ שמצביע למעלה ⬆️'}
                            </p>
                          </div>
                          
                          <div className="mt-3 p-3 bg-red-50 border-2 border-red-400 rounded-lg">
                            <p className="text-red-700 font-bold text-center">
                              ⚠️ {language === 'en' 
                                ? 'This button is in Safari app, NOT on this website!' 
                                : 'הכפתור הזה נמצא באפליקציית Safari, לא באתר הזה!'}
                            </p>
                          </div>
                        </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={iosSteps[2]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...iosSteps];
                            newSteps[2] = checked as boolean;
                            setIosSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            3
                          </div>
                          <div>
                          <p className="font-semibold mb-1">
                            {language === 'ar' ? 'إضافة إلى الشاشة الرئيسية' : language === 'fr' ? "Ajouter à l'écran d'accueil" : (language === 'en' ? 'Add to Home Screen' : 'הוסף למסך הבית')}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' 
                              ? 'بعد الضغط على المشاركة، قم بالتمرير لأسفل وابحث عن هذا الخيار'
                              : language === 'fr'
                              ? "Après avoir appuyé sur Partager, faites défiler vers le bas et cherchez cette option"
                              : language === 'en' 
                              ? 'After tapping Share, scroll down and look for this option' 
                              : 'אחרי לחיצה על שיתוף, גלול למטה וחפש את האפשרות הזו'}
                          </p>
                          {/* Visual Add to Home Screen Guide */}
                          <div className="mt-3 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-2 border-blue-300">
                            <div className="flex justify-center">
                              <div className="bg-white p-3 rounded-xl shadow-lg border border-gray-200 flex items-center gap-3">
                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                  <Plus className="h-6 w-6 text-blue-600" />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">
                                  {language === 'ar' ? 'إضافة إلى الشاشة الرئيسية' : language === 'fr' ? "Ajouter à l'écran d'accueil" : (language === 'en' ? 'Add to Home Screen' : 'הוסף למסך הבית')}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Checkbox 
                          checked={iosSteps[3]}
                          onCheckedChange={(checked) => {
                            const newSteps = [...iosSteps];
                            newSteps[3] = checked as boolean;
                            setIosSteps(newSteps);
                          }}
                          className="mt-1"
                        />
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            4
                          </div>
                          <div>
                          <p className="font-semibold mb-1">
                            {language === 'ar' ? 'تأكيد' : language === 'fr' ? 'Confirmer' : (language === 'en' ? 'Confirm' : 'אשר')}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' 
                              ? 'اضغط على "إضافة" في الزاوية العلوية اليمنى'
                              : language === 'fr'
                              ? 'Appuyez sur "Ajouter" dans le coin supérieur droit'
                              : language === 'en' 
                              ? 'Tap "Add" in the top right corner' 
                              : 'לחץ על "הוסף" בפינה הימנית העליונה'}
                          </p>
                          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-600 rounded text-xs font-semibold border border-gray-300">
                            <span>{language === 'ar' ? 'إجراء النظام' : language === 'fr' ? 'Action système' : (language === 'en' ? 'System Action' : 'פעולת מערכת')}</span>
                          </div>
                        </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-5"></div>
                        <div className="flex gap-4 flex-1">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                            ✓
                          </div>
                          <div>
                            <p className="font-semibold mb-1 text-blue-700">
                              {language === 'ar' ? 'تم!' : language === 'fr' ? 'Terminé!' : (language === 'en' ? 'Done!' : 'סיימת!')}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'ar' 
                                ? 'سيظهر رمز التطبيق على شاشتك الرئيسية'
                                : language === 'fr'
                                ? "L'icône de l'application apparaîtra sur votre écran d'accueil"
                                : language === 'en' 
                                ? 'The app icon will appear on your home screen' 
                                : 'האפליקציה תופיע במסך הבית שלך'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* iOS Video Tutorial - Hidden until real video is available */}
                    {/* 
                    <div className="mt-6 p-4 bg-muted/30 rounded-lg border">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Play className="h-5 w-5 text-blue-600" />
                        {language === 'ar' ? 'دليل الفيديو' : language === 'fr' ? 'Tutoriel vidéo' : (language === 'en' ? 'Video Tutorial' : 'מדריך וידאו')}
                      </h4>
                      <div className="aspect-video bg-black rounded-lg overflow-hidden">
                        <iframe
                          width="100%"
                          height="100%"
                          src="YOUR_REAL_IOS_TUTORIAL_VIDEO_URL"
                          title="iOS Installation Tutorial"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                    */}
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
