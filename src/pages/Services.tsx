import { Heart, Users, FileText, Phone, Home, Stethoscope, Sparkles, HandHeart, Brain, Scale, ClipboardList, Flower2, UsersRound, ExternalLink, FileHeart, Download, Smartphone, ShoppingCart, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import ConfidentialityForm from '@/components/ConfidentialityForm';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function Services() {
  const { t, language } = useLanguage();
  const [showConfidentialityForm, setShowConfidentialityForm] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBlock, setShowInstallBlock] = useState(false);

  useEffect(() => {
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches;
    
    if (!isInstalled) {
      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
        setShowInstallBlock(true);
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      };
    }
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      setShowInstallBlock(false);
      toast({
        title: t.home.installSuccess || '🎉 האפליקציה הותקנה בהצלחה!',
      });
    }

    setDeferredPrompt(null);
  };

  const content = {
    he: {
      title: 'השירותים שלנו',
      subtitle: 'עמותת משעול החיים פועלת למען חולים סופניים ובני משפחותיהם, ומעניקה ליווי הוליסטי — רגשי, חברתי, משפטי, רוחני ומעשי — מתוך מחויבות עמוקה לשמירה על כבוד האדם ואיכות חייו עד הרגע האחרון',
      wishes: 'מימוש משאלות אחרונות',
      wishesDesc: 'מימוש משאלותיהם האחרונות של מטופלים הנוטים למות. ביקור במקום אהוב, מפגש עם אדם קרוב, הקלטת מסר לבני המשפחה, או כל רצון אישי הניתן למימוש בכבוד ואהבה',
      wishesLink: 'למידע נוסף',
      personal: 'ליווי אישי וחברתי',
      personalDesc: 'מערך מתנדבים ואנשי מקצוע המלווים את המטופל ובני משפחתו. תמיכה רגשית, עזרה בהתארגנות יומיומית, והפעלת פעילויות המקלות את השגרה',
      emotional: 'תמיכה רגשית ורוחנית',
      emotionalDesc: 'ליווי על ידי פסיכולוגים, מטפלים רגשיים, יועצים רוחניים ואנשי אמונה. שיחות משמעות, פעילויות חווייתיות ליצירת זיכרון, ותמיכה רגשית מתמשכת',
      legal: 'סיוע משפטי וכלכלי',
      legalDesc: 'ייעוץ על ידי עורכי דין, מגשרים ויועצים כלכליים מתנדבים. סיוע בעריכת צוואות, ניהול נכסים, והכוונה למיצוי זכויות מול רשויות המדינה',
      bureaucratic: 'ליווי בירוקרטי ורפואי',
      bureaucraticDesc: 'סיוע בהתנהלות מול גורמים רפואיים וציבוריים. ליווי מול צוותי בתי חולים וקופות חולים, הדרכה למימוש זכויות, וליווי בתהליכי קבלת החלטות רפואיות',
      endOfLife: 'ליווי וייעוץ בתכנון מראש',
      endOfLifeDesc: 'תכנון סוף חיים בעמותה נועד להעניק למטופל ולמשפחתו ליווי הוליסטי ומכבד הכולל תמיכה רפואית, רגשית, חברתית, רוחנית, ומשפטית — מתוך מטרה לאפשר לאדם לבחור בעצמאות ובהכרה מלאה כיצד יעבור את תקופת חייו האחרונה בכבוד, בשלווה ובנוכחות תומכת של אנשי מקצוע ומתנדבים',
      bereavement: 'ליווי משפחתי לאחר הפטירה',
      bereavementDesc: 'ליווי מתמשך לאחר הפטירה. סיוע בארגון הלוויה, ליווי רגשי וקבוצות תמיכה לאבלים, עזרה בירוקרטית, ופעילויות הנצחה וזיכרון',
      bereavementLink: 'למידע נוסף',
      community: 'קהילה והתנדבות',
      communityDesc: 'קהילה רחבה של מתנדבים מתחומים שונים: עובדים סוציאליים, פסיכולוגים, מטפלים, יועצים רוחניים, עורכי דין, מגשימי משאלות ועוד. הכשרות למתנדבים ובניית רשת ארצית של חמלה',
      cta: 'צור קשר לקבלת עזרה',
      serviceProvidersTitle: 'לנותני שירותים ומתנדבים',
      serviceProvidersDesc: 'אם את/ה נותן/ת שירות או מתנדב/ת בעמותה, חובה למלא את טופס שמירת הסודיות והפרטיות',
      confidentialityFormButton: 'מלא/י טופס סודיות',
    },
    en: {
      title: 'Our Services',
      subtitle: 'Meshol HaChaim provides holistic support for terminally ill patients and their families - emotional, social, legal, spiritual, and practical - with deep commitment to preserving human dignity and quality of life',
      wishes: 'Final Wishes Fulfillment',
      wishesDesc: 'Fulfilling the final wishes of terminally ill patients. Visits to cherished places, meetings with loved ones, recording messages for family, or any personal desire that can be fulfilled with dignity and love',
      wishesLink: 'Learn more',
      personal: 'Personal and Social Support',
      personalDesc: 'Network of volunteers and professionals supporting patients and families. Emotional support, daily organization assistance, and activities that ease routine',
      emotional: 'Emotional and Spiritual Support',
      emotionalDesc: 'Support by psychologists, emotional therapists, spiritual counselors, and faith leaders. Meaningful conversations, experiential activities for creating memories, and ongoing emotional support',
      legal: 'Legal and Financial Assistance',
      legalDesc: 'Consultation by volunteer attorneys, mediators, and financial advisors. Help with wills, asset management, and guidance on rights with government authorities',
      bureaucratic: 'Bureaucratic and Medical Guidance',
      bureaucraticDesc: 'Assistance dealing with medical and public entities. Support with hospital teams and health funds, guidance on rights utilization, and support in medical decision-making',
      endOfLife: 'Advance Care Planning and Guidance',
      endOfLifeDesc: 'End-of-life planning at the organization aims to provide patients and their families with holistic and dignified support including medical, emotional, social, spiritual, and legal assistance — enabling individuals to choose independently and consciously how to spend their final days with dignity, peace, and the supportive presence of professionals and volunteers',
      bereavement: 'Family Support After Loss',
      bereavementDesc: 'Continued support after bereavement. Help with funeral arrangements, emotional support and bereavement groups, bureaucratic assistance, and memorial activities',
      bereavementLink: 'Learn more',
      community: 'Community and Volunteering',
      communityDesc: 'Wide community of volunteers from various fields: social workers, psychologists, therapists, spiritual counselors, attorneys, wish granters, and more. Volunteer training and building a national network of compassion',
      cta: 'Contact us for help',
      serviceProvidersTitle: 'For Service Providers and Volunteers',
      serviceProvidersDesc: 'If you are a service provider or volunteer with the organization, you must fill out the confidentiality and privacy form',
      confidentialityFormButton: 'Fill Confidentiality Form',
    },
  };

  const text = content[language as 'he' | 'en'] || content.en;

  const services = [
    {
      icon: Sparkles,
      title: text.wishes,
      description: text.wishesDesc,
      color: 'text-primary',
    },
    {
      icon: HandHeart,
      title: text.personal,
      description: text.personalDesc,
      color: 'text-secondary',
    },
    {
      icon: Brain,
      title: text.emotional,
      description: text.emotionalDesc,
      color: 'text-accent',
    },
    {
      icon: Scale,
      title: text.legal,
      description: text.legalDesc,
      color: 'text-primary',
    },
    {
      icon: ClipboardList,
      title: text.bureaucratic,
      description: text.bureaucraticDesc,
      color: 'text-secondary',
    },
    {
      icon: FileHeart,
      title: text.endOfLife,
      description: text.endOfLifeDesc,
      color: 'text-primary',
    },
    {
      icon: Flower2,
      title: text.bereavement,
      description: text.bereavementDesc,
      color: 'text-accent',
    },
    {
      icon: UsersRound,
      title: text.community,
      description: text.communityDesc,
      color: 'text-primary',
    },
  ];

  return (
    <div className="container py-12">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
        <p className="text-xl text-muted-foreground">{text.subtitle}</p>
      </div>

      {/* Download App Info - For Staff & Volunteers */}
      <section className="mb-16">
        <Card className="shadow-2xl border-2 border-purple-200 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 text-white text-center">
            <Smartphone className="h-12 w-12 mx-auto mb-3" />
            <h2 className="text-2xl md:text-3xl font-bold mb-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'en' ? '📱 Download Our Mobile App' : '📱 הורד את האפליקציה לנייד'}
            </h2>
            <p className="text-lg opacity-90" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Access for all staff and volunteers to provide services from mobile - works offline too!' 
                : 'גישה לכל הצוותים והמתנדבים למתן השירותים מהטלפון - עובד גם ללא אינטרנט!'}
            </p>
          </div>
          
          <CardContent className="pt-8 pb-8">
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Download className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold mb-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Free & Easy' : 'חינם ופשוט'}
                </h3>
                <p className="text-sm text-muted-foreground" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' 
                    ? 'No app store needed, install directly' 
                    : 'אין צורך בחנות אפליקציות, התקנה ישירה'}
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold mb-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'Works Offline' : 'עובד ללא אינטרנט'}
                </h3>
                <p className="text-sm text-muted-foreground" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' 
                    ? 'Access forms and info without connection' 
                    : 'גישה לטפסים ומידע גם בלי חיבור'}
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-bold mb-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' ? 'All Services' : 'כל השירותים'}
                </h3>
                <p className="text-sm text-muted-foreground" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  {language === 'en' 
                    ? 'Forms, wishes, documents in one place' 
                    : 'טפסים, משאלות, מסמכים במקום אחד'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white font-bold shadow-lg hover:shadow-xl transition-all text-lg px-8"
              >
                <Link to="/install">
                  <Download className="h-6 w-6 me-2" />
                  {language === 'en' ? 'View Installation Guide' : 'הוראות התקנה מפורטות'}
                </Link>
              </Button>
              
              {deferredPrompt && (
                <Button 
                  onClick={handleInstallClick}
                  size="lg"
                  variant="outline"
                  className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-bold"
                >
                  <Smartphone className="h-5 w-5 me-2" />
                  {language === 'en' ? 'Quick Install' : language === 'ru' ? 'Быстрая установка' : language === 'ar' ? 'تثبيت سريع' : language === 'fr' ? 'Installation rapide' : 'התקנה מהירה'}
                </Button>
              )}
            </div>

            <p className="text-center text-xs text-muted-foreground mt-6" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? '✓ Works on iPhone and Android • ✓ No personal details needed • ✓ Takes 30 seconds' 
                : '✓ עובד באייפון ואנדרואיד • ✓ לא דורש פרטים אישיים • ✓ לוקח 30 שניות'}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Install App Block */}
      {showInstallBlock && (
        <section className="mb-12">
          <Card className="shadow-xl border-2 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1" dir={language === 'he' ? 'rtl' : 'ltr'}>
                      {t.home.installPrompt}
                    </h3>
                    <p className="text-sm text-muted-foreground" dir={language === 'he' ? 'rtl' : 'ltr'}>
                      {t.home.installPromptDesc}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button 
                    onClick={handleInstallClick}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white font-bold shadow-lg hover:shadow-xl transition-all"
                  >
                    <Download className="h-5 w-5 me-2" />
                    {t.home.installButton}
                  </Button>
                  <Button 
                    asChild
                    size="lg"
                    variant="outline"
                  >
                    <Link to="/install">
                      {language === 'en' ? 'Learn More' : language === 'ru' ? 'Узнать больше' : language === 'ar' ? 'تعرف على المزيد' : language === 'fr' ? 'En savoir plus' : 'מידע נוסף'}
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
        {services.map((service, index) => (
          <Card
            key={index}
            className="hover-lift animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader>
              <service.icon className={`h-12 w-12 ${service.color} mb-4`} />
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            {index === 0 && (
              <CardContent>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to="/my-wish">
                    {text.wishesLink}
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            )}
            {index === 6 && (
              <CardContent>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to="/family-info">
                    {text.bereavementLink}
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Store Section - לב המשעול */}
      <section className="mb-10 sm:mb-12 md:mb-16">
        <Card className="shadow-2xl border-2 border-primary/30 overflow-hidden hover:shadow-3xl transition-shadow">
          <div className="bg-gradient-to-r from-primary to-primary/80 p-4 sm:p-6 md:p-8 text-white text-center">
            <ShoppingCart className="h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16 mx-auto mb-3 sm:mb-4 animate-pulse" />
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3 text-center" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'he' ? '🛒 משעול הלב - חנות לתמיכה והנצחה' : '🛒 Heart of the Path - Support & Memorial Store'}
            </h2>
            <p className="text-base sm:text-lg md:text-xl opacity-95 max-w-2xl mx-auto text-center px-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'he' 
                ? 'מוצרים ושירותים איכותיים להנגשת איכות חיים ודרכי הנצחה משמעותיות' 
                : 'Quality products and services for life enhancement and meaningful memorials'}
            </p>
            <p className="text-[10px] sm:text-xs text-black dark:text-white max-w-3xl mx-auto text-center mt-3 sm:mt-4 px-2 sm:px-4 leading-relaxed font-bold" dir={language === 'he' ? 'rtl' : 'ltr'}>
              {language === 'he'
                ? 'חנות העמותה ומוצריה ניתנים כשירות לקידום מטרות העמותה. כל תקבול הנובע מרכישת מוצר או שירות מהווה תרומה ישירה לפעילות העמותה ולהמשך סיוע למטופלים ולמשפחותיהם'
                : 'The foundation\'s store and its products are provided as a service to promote the foundation\'s goals. All proceeds from purchasing a product or service constitute a direct donation to the foundation\'s activities and continued assistance to patients and their families'}
            </p>
          </div>
          
          <CardContent className="pt-6 sm:pt-8 md:pt-10 pb-6 sm:pb-8 md:pb-10 px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8">
              <div className="text-center" dir={language === 'he' ? 'rtl' : 'ltr'}>
                <div className="bg-purple-100 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Heart className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-purple-600" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 text-center">
                  {language === 'he' ? 'מוצרי תמיכה' : 'Support Products'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">
                  {language === 'he' 
                    ? 'ציוד סיעודי, מוצרי נוחות ואיכות חיים למטופלים ובני משפחה' 
                    : 'Nursing equipment, comfort and quality of life products'}
                </p>
              </div>
              
              <div className="text-center" dir={language === 'he' ? 'rtl' : 'ltr'}>
                <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Sparkles className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-blue-600" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 text-center">
                  {language === 'he' ? 'הנצחה משמעותית' : 'Meaningful Memorials'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">
                  {language === 'he' 
                    ? 'מוצרי הנצחה מותאמים אישית לזיכרון נצחי של יקיריכם' 
                    : 'Personalized memorial products for eternal memory'}
                </p>
              </div>
              
              <div className="text-center sm:col-span-2 md:col-span-1" dir={language === 'he' ? 'rtl' : 'ltr'}>
                <div className="bg-green-100 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <HandHeart className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-green-600" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1 sm:mb-2 text-center">
                  {language === 'he' ? 'תומך בעמותה' : 'Supports Foundation'}
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  {language === 'he' 
                    ? 'כל רכישה תומכת במשפחות נוספות ומאפשרת שירותים חינמיים' 
                    : 'Every purchase supports more families and enables free services'}
                </p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white font-bold shadow-2xl hover:shadow-3xl transition-all text-xl px-12 py-6 h-auto hover:scale-105"
              >
                <Link to="/store">
                  <ShoppingCart className="h-7 w-7 me-3" />
                  {language === 'he' ? 'כניסה לחנות' : 'Enter Store'}
                  <ArrowRight className={`h-6 w-6 ${language === 'he' ? 'mr-3' : 'ml-3'}`} />
                </Link>
              </Button>
              
              <p className="text-sm text-muted-foreground text-center" dir={language === 'he' ? 'rtl' : 'ltr'}>
                {language === 'he' 
                  ? '⚡ משלוח מהיר | 🔒 תשלום מאובטח | 💚 תמיכה מקצועית' 
                  : '⚡ Fast Shipping | 🔒 Secure Payment | 💚 Professional Support'}
              </p>
              
              <p className="text-xs text-center text-muted-foreground" dir={language === 'he' ? 'rtl' : 'ltr'}>
                {language === 'he' 
                  ? '⏱️ זמן אספקה: 7-21 ימי עסקים (המוצר מוזמן במיוחד עבורכם)' 
                  : '⏱️ Delivery Time: 7-21 business days (product ordered specially for you)'}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Service Providers Section */}
      <Card className="mb-8 border-primary/20 bg-primary/5" dir={language === 'he' ? 'rtl' : 'ltr'}>
        <CardHeader>
          <div className="flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">{text.serviceProvidersTitle}</CardTitle>
              <CardDescription className="text-base mt-2">
                {text.serviceProvidersDesc}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            size="lg"
            onClick={() => setShowConfidentialityForm(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <FileText className="h-5 w-5 mr-2" />
            {text.confidentialityFormButton}
          </Button>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button size="lg" asChild>
          <Link to="/contact">{text.cta}</Link>
        </Button>
      </div>

      {/* Confidentiality Form Modal */}
      {showConfidentialityForm && (
        <ConfidentialityForm onClose={() => setShowConfidentialityForm(false)} />
      )}
    </div>
  );
}
