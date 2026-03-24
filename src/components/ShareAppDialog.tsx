import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Share2, Mail, MessageCircle, Smartphone, QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import logoIcon from "@/assets/logo-icon.png";

export function ShareAppDialog() {
  const [email, setEmail] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [customUrl, setCustomUrl] = useState("");
  const { toast } = useToast();
  const { language } = useLanguage();
  
  // Use custom URL if provided, otherwise use production domain
  // Remove any trailing slashes or /install to prevent double /install/install
  const cleanUrl = (customUrl || "https://wol.org.il").replace(/\/(install\/?)?$/, '');
  const baseUrl = cleanUrl;
  const installUrl = `${baseUrl}/install`;
  
  const appName = language === 'ar' 
    ? 'دنييلا - خدمة تلطيفية شاملة'
    : language === 'fr'
    ? 'Daniella - Service Palliatif Complet'
    : language === 'en'
    ? 'Daniella - Comprehensive Palliative Service'
    : 'דניאלה - שירות פליאטיבי מקיף';
    
  const shareText = language === 'ar'
    ? `🌟 مرحباً! أرسل لك تطبيقاً سيساعدك:

📱 تطبيق "${appName}"

كيف تثبته؟ بسيط جداً:
1️⃣ انقر على هذا الرابط: ${installUrl}
2️⃣ في الصفحة التي تفتح، انقر على زر "تنزيل على الهاتف"
3️⃣ سيظهر التطبيق على شاشتك الرئيسية

💡 يعمل التطبيق حتى بدون إنترنت!
📞 للأسئلة: اتصل عبر الموقع`
    : language === 'fr'
    ? `🌟 Salut ! Je vous envoie une application qui vous aidera :

📱 Application "${appName}"

Comment l'installer ? Très simple :
1️⃣ Cliquez sur ce lien : ${installUrl}
2️⃣ Sur la page qui s'ouvre, cliquez sur le bouton "Télécharger sur le téléphone"
3️⃣ L'application apparaîtra sur votre écran d'accueil

💡 L'application fonctionne même sans Internet !
📞 Pour les questions : contactez via le site`
    : language === 'en'
    ? `🌟 Hi! I'm sending you an app that will help you:

📱 "${appName}" App

How to install? Very simple:
1️⃣ Click on this link: ${installUrl}
2️⃣ On the page that opens, click the "Download to Phone" button
3️⃣ The app will appear on your home screen

💡 The app works even without internet!
📞 For questions: contact via the website`
    : `🌟 היי! אני שולח לך אפליקציה שתעזור לך:

📱 אפליקציית "${appName}"

איך מתקינים? פשוט מאוד:
1️⃣ לחץ על הקישור הזה: ${installUrl}
2️⃣ בדף שנפתח, לחץ על כפתור "הורד לטלפון"
3️⃣ האפליקציה תופיע אצלך במסך הבית

💡 האפליקציה עובדת גם בלי אינטרנט!
📞 לשאלות: צור קשר דרך האתר`;

  const handleWhatsAppShare = async () => {
    // Try native share first (works best on mobile)
    if (navigator.share) {
      try {
        await navigator.share({
          title: appName,
          text: shareText,
        });
        return;
      } catch (err) {
        // User cancelled or share failed, continue to fallback
        console.log("Share cancelled or failed:", err);
      }
    }
    
    // Use wa.me which works universally and doesn't get blocked
    const encodedText = encodeURIComponent(shareText);
    const whatsappUrl = `https://wa.me/?text=${encodedText}`;
    
    // Open WhatsApp link - works on both mobile and desktop
    window.open(whatsappUrl, "_blank");
  };

  const handleSMSShare = async () => {
    // Copy to clipboard
    try {
      await navigator.clipboard.writeText(shareText);
      toast({
        title: "הטקסט הועתק!",
        description: "הטקסט הועתק ללוח - הדבק אותו באפליקציית ההודעות שלך",
      });
    } catch (err) {
      toast({
        title: "שגיאה",
        description: "לא ניתן להעתיק את הטקסט",
        variant: "destructive",
      });
    }
  };

  const handleEmailShare = () => {
    const emailSubject = `אפליקציית ${appName} - הזמנה להתקנה`;
    
    // Use mailto link directly - more reliable than navigator.share for email
    const subject = encodeURIComponent(emailSubject);
    const body = encodeURIComponent(shareText);
    const mailtoLink = `mailto:?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    toast({
      title: "פותח את אפליקציית המייל",
      description: "אם המייל לא נפתח, העתק את הטקסט ידנית",
    });
  };

  const handleSendInstructions = async () => {
    if (!email) {
      toast({
        title: "שגיאה",
        description: "נא להזין כתובת מייל",
        variant: "destructive",
      });
      return;
    }

    try {
      const instructionsText = `
🌟 הנחיות התקנת אפליקציית ${appName}

שלב 1: כניסה לאתר
היכנס לקישור הבא מהמכשיר הנייד שלך:
${installUrl}

שלב 2: התקנה
במכשירי Android:
• לחץ על כפתור "הורד לטלפון"
• אשר את ההתקנה
• האפליקציה תופיע במסך הבית

במכשירי iPhone:
• פתח את הדף בדפדפן Safari
• לחץ על כפתור השיתוף למטה (ריבוע עם חץ למעלה)
• גלול למטה ובחר "הוסף למסך הבית"
• לחץ על "הוסף" בפינה הימנית העליונה

שלב 3: שימוש באפליקציה
לאחר ההתקנה, תוכל לפתוח את האפליקציה ישירות ממסך הבית של הטלפון שלך.
האפליקציה פועלת גם במצב לא מקוון!

📞 לשאלות: צור קשר דרך האתר
      `.trim();
      
      // Open email client - send to office with recipient email in subject
      const subject = encodeURIComponent(`הנחיות התקנה - ${appName} - ${email}`);
      const body = encodeURIComponent(instructionsText);
      const mailtoLink = `mailto:office@wol.org.il?subject=${subject}&body=${body}`;
      
      window.open(mailtoLink, '_blank');

      toast({
        title: "אפליקציית המייל נפתחה",
        description: "שלח את המייל ל-office@wol.org.il",
      });
      setEmail("");
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "שגיאה",
        description: "אירעה שגיאה",
        variant: "destructive",
      });
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(installUrl);
    toast({
      title: "הקישור הועתק!",
      description: "הקישור להתקנה הועתק ללוח",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="default" size="sm">
          <Share2 className="ml-2 h-4 w-4" />
          שתף אפליקציה
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl" aria-describedby="share-dialog-description">
        <DialogHeader>
          <DialogTitle className="text-2xl">שיתוף והתקנת ישומון של משעול החיים</DialogTitle>
        </DialogHeader>
        <p id="share-dialog-description" className="sr-only">
          שתף את האפליקציה באמצעות WhatsApp, SMS, מייל או QR Code
        </p>
        
        <div className="space-y-6">
          {/* Production URL Input */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-500 rounded-lg p-4">
            <h3 className="text-sm font-semibold mb-2 text-yellow-800 dark:text-yellow-200">
              ⚠️ חשוב! הזן את כתובת האפליקציה הפרוסמת
            </h3>
            <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-3">
              כדי שהשיתוף יעבוד, עליך לפרסם את האפליקציה ולהזין את הכתובת שלה כאן
            </p>
            <div>
              <Label htmlFor="production-url" className="text-xs">כתובת האפליקציה (לדוגמה: https://your-app.lovable.app)</Label>
              <Input
                id="production-url"
                type="url"
                placeholder="https://your-app.lovable.app"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                dir="ltr"
                className="mt-1"
              />
            </div>
          </div>
          {/* QR Code Section */}
          <div className="flex flex-col items-center p-6 bg-muted rounded-lg">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <QrCode className="h-5 w-5" />
              סרוק להתקנה מהירה
            </h3>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <QRCodeSVG 
                value={installUrl} 
                size={240} 
                level="H"
                fgColor="#7C3AED"
                bgColor="#FFFFFF"
              />
            </div>
            <p className="text-sm text-muted-foreground mt-3 text-center font-medium">
              סרוק עם מצלמת הטלפון ← יפתח את דף ההתקנה
            </p>
            <p className="text-xs text-muted-foreground mt-1 text-center">
              {installUrl}
            </p>
          </div>

          {/* Share Options */}
          <div>
            <h3 className="text-lg font-semibold mb-3">שתף באמצעות</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button onClick={handleWhatsAppShare} variant="outline" className="h-auto py-4">
                <MessageCircle className="ml-2 h-5 w-5 text-green-600" />
                <span>WhatsApp</span>
              </Button>
              <Button onClick={handleSMSShare} variant="outline" className="h-auto py-4">
                <Smartphone className="ml-2 h-5 w-5 text-blue-600" />
                <span>SMS</span>
              </Button>
              <Button onClick={handleEmailShare} variant="outline" className="h-auto py-4">
                <Mail className="ml-2 h-5 w-5 text-red-600" />
                <span>מייל</span>
              </Button>
              <Button onClick={handleCopyLink} variant="outline" className="h-auto py-4">
                <Share2 className="ml-2 h-5 w-5" />
                <span>העתק קישור</span>
              </Button>
            </div>
          </div>

          {/* Send Instructions via Email */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-3">שלח הנחיות התקנה במייל</h3>
            <div className="space-y-3">
              <div>
                <Label htmlFor="email">כתובת מייל</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  dir="ltr"
                />
              </div>
              <Button 
                onClick={handleSendInstructions}
                className="w-full"
              >
                שלח הנחיות במייל
              </Button>
            </div>
          </div>

          {/* Installation Link */}
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm font-semibold mb-2">קישור להתקנה:</p>
            <code className="text-xs break-all block bg-background p-2 rounded">
              {installUrl}
            </code>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
