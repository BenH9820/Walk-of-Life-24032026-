import { Heart, Users, Award, ArrowRight, HandHeart, Sparkles, Brain, UserCircle, HelpingHand, Star, BookOpen, Database, ExternalLink, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@/assets/hero-care.jpg';
import gradientBg from '@/assets/gradient-bg.jpg';
import logoHebrew from '@/assets/logo.png';
import logoEnglish from '@/assets/logo-english.png';
import logoArabic from '@/assets/logo-arabic.png';
import heroHands from '@/assets/hero-hands.png';
import donationQR from '@/assets/donation-qr.png';
import volunteerQR from '@/assets/volunteer-qr.png';
import donationQREnglish from '@/assets/donation-qr-en.png';
import volunteerQREnglish from '@/assets/volunteer-qr-en.png';
import accessibilityLogo from '@/assets/accessibility-logo.png';
import privacyLogo from '@/assets/privacy-logo.png';
import logoHeaderCta from '@/assets/logo-header-cta.png';
import PartnerLogos from '@/components/PartnerLogos';

export default function Home() {
  const { t, language, dir } = useLanguage();

  const getHeroLogo = () => {
    switch(language) {
      case 'ar':
        return logoArabic;
      case 'en':
        return logoEnglish;
      default:
        return logoHebrew;
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        className="relative min-h-[500px] sm:min-h-[600px] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(178, 245, 245, 0.85), rgba(153, 238, 238, 0.85)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Accessibility and Privacy Badges */}
        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 z-50 flex gap-2 sm:gap-3">
          <Link
            to="/accessibility"
            className="flex flex-col items-center gap-0.5 sm:gap-1 bg-white p-1 sm:p-1.5 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 relative"
            aria-label="הצהרת נגישות"
          >
            <span className="sr-only" dir="rtl">
              עמותת משעול החיים ע.ר. 580767721 הינה עמותה ללא מטרות רווח למתן שירותים ותמיכה לחולים בגירים הנוטים למות ולבני משפחתם.
            </span>
            <img 
              src={accessibilityLogo} 
              alt="הצהרת נגישות" 
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <span className="text-[9px] sm:text-[10px] font-bold text-[#006666] text-center leading-tight">
              הצהרת נגישות
            </span>
          </Link>
          
          <Link
            to="/privacy"
            className="flex flex-col items-center gap-0.5 sm:gap-1 bg-white p-1 sm:p-1.5 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 relative"
            aria-label="הצהרת פרטיות מידע"
          >
            <span className="sr-only" dir="rtl">
              🛡️ הצהרת פרטיות – עמותת משעול החיים (ע"ר 580767721). עמותת משעול החיים מכבדת את פרטיות המשתמשים באתר זה ופועלת בהתאם לחוקי מדינת ישראל ולהנחיות הגנת הפרטיות המקובלות בעולם.
            </span>
            <img 
              src={privacyLogo} 
              alt="הצהרת פרטיות מידע" 
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <span className="text-[9px] sm:text-[10px] font-bold text-[#006666] text-center leading-tight">
              הצהרת פרטיות
            </span>
          </Link>
        </div>
        
        {/* Copyright Text */}
        <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-1/4 z-50 text-[8px] sm:text-[10px] text-[#581c87] font-semibold" dir={dir}>
          © 2025 עמותת משעול החיים (ע"ר). כל הזכויות שמורות.
        </div>

        <div className="container text-center z-10 py-8 sm:py-12 md:py-20 px-4 sm:px-6 animate-fade-in bg-white rounded-lg shadow-lg mx-4 sm:mx-auto">
          <img 
            src={getHeroLogo()} 
            alt={language === 'en' ? 'Walk of Life Foundation Logo' : language === 'ar' ? 'شعار مؤسسة درب الحياة' : 'לוגו משעול החיים'} 
            className="h-24 sm:h-32 md:h-40 mx-auto mb-2" 
          />
          <p className="text-xs sm:text-sm mb-6 sm:mb-8 font-medium" style={{ color: '#581c87' }}>ע.ר. 580767721</p>
          
          <div className="max-w-4xl mx-auto my-6 sm:my-8 md:my-12">
            <img 
              src={heroHands} 
              alt="ידיים מחזיקות אחת בשנייה" 
              className="w-full h-auto rounded-lg shadow-2xl"
              loading="lazy"
            />
          </div>
          
          <div className="mt-6 sm:mt-8 md:mt-12">
            <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto font-medium whitespace-pre-line text-center px-4" style={{ color: '#581c87' }}>
              {t.hero.subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <div className="flex flex-col items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <Button size="lg" asChild className="bg-white text-secondary hover:bg-white/90 px-6 sm:px-8 py-5 sm:py-6 font-medium text-base sm:text-lg w-full sm:w-auto min-h-[48px]">
                <Link to="/contact" className="flex items-center justify-center">
                  {t.hero.getHelp}
                  <ArrowRight className="ms-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
            </div>
            
            <div className="flex flex-col items-center w-full sm:w-auto">
              <Button
                size="lg"
                asChild
                className="bg-accent text-secondary hover:bg-accent/90 px-6 sm:px-8 py-5 sm:py-6 font-medium text-base sm:text-lg w-full sm:w-auto min-h-[48px]"
              >
                <Link to="/volunteers" className="flex items-center justify-center">{t.hero.volunteer}</Link>
              </Button>
              <div className="flex flex-col items-center mt-2 sm:mt-3">
                <p className="text-xs sm:text-sm font-bold mb-1 sm:mb-2 text-secondary">{t.hero.volunteerQRText}</p>
                <a 
                  href={language === 'en' ? 'https://en.wol.org.il/volunteering' : 'https://www.wol.org.il/volunteering'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <img 
                    src={language === 'en' ? volunteerQREnglish : volunteerQR} 
                    alt="QR קוד להתנדבות" 
                    className="w-20 h-20 sm:w-24 sm:h-24 bg-white p-2 rounded-lg shadow-lg"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 px-8 sm:px-12 py-5 sm:py-6 text-lg sm:text-2xl font-bold shadow-2xl animate-blink border-4 border-white w-full sm:w-auto min-h-[56px]">
                <Link to="/donate" className="flex items-center justify-center">{t.hero.donate}</Link>
              </Button>
              <div className="flex flex-col items-center">
                <p className="text-xs sm:text-sm font-bold mb-1 sm:mb-2" style={{ color: '#581c87' }}>{t.hero.donateQRText}</p>
                <a 
                  href={language === 'en' ? 'https://en.wol.org.il/donate/' : '/donate'}
                  target={language === 'en' ? '_blank' : '_self'}
                  rel={language === 'en' ? 'noopener noreferrer' : undefined}
                  className="hover:opacity-80 transition-opacity"
                >
                  <img 
                    src={language === 'en' ? donationQREnglish : donationQR} 
                    alt="QR קוד לתרומה" 
                    className="w-20 h-20 sm:w-24 sm:h-24 bg-white p-2 rounded-lg shadow-lg"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos Carousel */}
      <PartnerLogos />

      {/* Impact Counter */}
      <section className="py-16 bg-white">
        <div className="container">
          {/* Statistical Highlight */}
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 shadow-lg">
              <div className="text-5xl font-bold mb-2 text-center" style={{ color: '#581c87' }}>35,000</div>
              <p className="text-lg font-semibold text-secondary mb-2 text-center">{t.home.statisticsHighlight}</p>
              <p className="text-sm font-bold text-center" style={{ color: '#581c87' }}>{t.home.statisticsNote}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card className="hover-lift animate-scale-in">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-sm font-bold mb-3 text-center" style={{ color: '#581c87' }}>{t.home.gapTitle}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">{t.home.receivingCare}</span>
                    <span className="text-lg font-bold text-primary">1,012</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">{t.home.gap}</span>
                    <span className="text-lg font-bold text-destructive">33,988</span>
                  </div>
                  <p className="text-xs font-semibold text-center" style={{ color: '#581c87' }}>{t.home.patientsWithoutCare}</p>
                  <div className="bg-primary/10 rounded p-2 mt-3">
                    <p className="font-bold text-sm text-center" style={{ color: '#581c87' }}>{t.home.coverageRate}</p>
                  </div>
                  <p className="font-bold text-sm mt-2 text-center" style={{ color: '#581c87' }}>{t.home.noCareStat}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-secondary mx-auto mb-4" />
                <div className="text-5xl font-bold text-secondary mb-2 text-center" dir={dir}>130+</div>
                <p className="text-sm font-semibold text-secondary mb-1 text-center" dir={dir}>{t.home.volunteersTitle}</p>
                <p className="text-xs font-bold mb-3 text-center" style={{ color: '#581c87' }} dir={dir}>
                  {t.home.projectedActivity}
                </p>
                <div className="text-xs space-y-1 text-center" dir={dir} style={{ color: '#581c87' }}>
                  <p className="font-semibold">{t.home.newPatients}</p>
                  <p className="font-semibold">{t.home.caregiverRotations}</p>
                  <p className="font-semibold">{t.home.familiesSupport}</p>
                  <p className="font-semibold">{t.home.lastWishesFulfilled}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="hover-lift animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                <div className="text-5xl font-bold text-accent mb-2 text-center" dir={dir}>50+</div>
                <p className="text-sm leading-relaxed font-semibold text-center" style={{ color: '#581c87' }} dir={dir}>
                  {t.home.achievement2024}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Store Section - לב המשעול */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-white to-primary/5">
        <div className="container">
          <Card className="shadow-2xl border-2 border-primary/30 overflow-hidden hover:shadow-3xl transition-shadow">
            <div className="bg-gradient-to-r from-primary to-primary/80 p-8 text-white text-center">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 animate-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center" dir={dir}>
                {language === 'he' ? '🛒 משעול הלב - חנות לתמיכה והנצחה' : '🛒 Heart of the Path - Support & Memorial Store'}
              </h2>
              <p className="text-xl opacity-95 max-w-2xl mx-auto text-center" dir={dir}>
                {language === 'he' 
                  ? 'מוצרים ושירותים איכותיים להנגשת איכות חיים ודרכי הנצחה משמעותיות' 
                  : 'Quality products and services for life enhancement and meaningful memorials'}
              </p>
              <p className="text-xs text-black dark:text-white max-w-3xl mx-auto text-center mt-4 px-4 leading-relaxed font-bold" dir={dir}>
                {language === 'he'
                  ? 'חנות העמותה ומוצריה ניתנים כשירות לקידום מטרות העמותה. כל תקבול הנובע מרכישת מוצר או שירות מהווה תרומה ישירה לפעילות העמותה ולהמשך סיוע למטופלים ולמשפחותיהם'
                  : 'The foundation\'s store and its products are provided as a service to promote the foundation\'s goals. All proceeds from purchasing a product or service constitute a direct donation to the foundation\'s activities and continued assistance to patients and their families'}
              </p>
            </div>
            
            <CardContent className="pt-10 pb-10">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center" dir={dir}>
                  <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-10 w-10 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-center">
                    {language === 'he' ? 'מוצרי תמיכה' : 'Support Products'}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center">
                    {language === 'he' 
                      ? 'ציוד סיעודי, מוצרי נוחות ואיכות חיים למטופלים ובני משפחה' 
                      : 'Nursing equipment, comfort and quality of life products'}
                  </p>
                </div>
                
                <div className="text-center" dir={dir}>
                  <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-10 w-10 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-center">
                    {language === 'he' ? 'הנצחה משמעותית' : 'Meaningful Memorials'}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center">
                    {language === 'he' 
                      ? 'מוצרי הנצחה מותאמים אישית לזיכרון נצחי של יקיריכם' 
                      : 'Personalized memorial products for eternal memory'}
                  </p>
                </div>
                
                <div className="text-center" dir={dir}>
                  <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HandHeart className="h-10 w-10 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-center">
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
                
                <p className="text-sm text-muted-foreground text-center" dir={dir}>
                  {language === 'he' 
                    ? '⚡ משלוח מהיר | 🔒 תשלום מאובטח | 💚 תמיכה מקצועית' 
                    : '⚡ Fast Shipping | 🔒 Secure Payment | 💚 Professional Support'}
                </p>
                
                <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 rounded-lg p-4 max-w-2xl mx-auto" dir={dir}>
                  <p className="text-sm font-semibold text-orange-800 dark:text-orange-200 text-center">
                    {language === 'he' 
                      ? '⏱️ זמן אספקה: 7-21 ימי עסקים (המוצר מוזמן במיוחד עבורכם)' 
                      : '⏱️ Delivery: 7-21 business days (products ordered specially for you)'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-b from-white to-background">
        <div className="container">
          <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-center">{t.home.servicesTitle}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-center" dir={dir}>
              {t.home.servicesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <HandHeart className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.palliativeJourney}</h3>
                <p className="text-sm text-muted-foreground text-center mb-4">
                  {t.home.palliativeJourneyDesc}
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to="/palliative-care">
                    למידע נוסף
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <Sparkles className="h-10 w-10 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.spiritualSupport}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.spiritualSupportDesc}
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <Brain className="h-10 w-10 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.mentalSupport}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.mentalSupportDesc}
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <Users className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.socialSupport}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.socialSupportDesc}
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <UserCircle className="h-10 w-10 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.personalSupport}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.personalSupportDesc}
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <Star className="h-10 w-10 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.wishFulfillment}</h3>
                <p className="text-sm text-muted-foreground text-center mb-4">
                  {t.home.wishFulfillmentDesc}
                </p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link to="/my-wish">
                    למידע נוסף
                    <ExternalLink className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <BookOpen className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.advancePlanning}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.advancePlanningDesc}
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-lift">
              <CardContent className="pt-6" dir={dir}>
                <Database className="h-10 w-10 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-center">{t.home.digitalLegacy}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {t.home.digitalLegacyDesc}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgb(102, 224, 224), rgb(64, 217, 217))' }}>
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        <div className="container text-center relative z-10" dir={dir}>
          {/* Main CTA Header */}
          <div className="mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-4 mb-6 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border-2 border-white/50 shadow-2xl hover-scale animate-pulse">
              <img src={logoHeaderCta} alt="לוגו משעול החיים" className="h-12 w-auto" />
              <h2 className="text-2xl md:text-3xl font-black tracking-tight drop-shadow-2xl text-center" style={{ color: '#581c87' }}>
                {t.home.ctaTitle}
              </h2>
            </div>
          </div>
          
          {/* Impact Message */}
          <div className="mb-10 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="inline-block px-10 py-6 bg-white/90 rounded-2xl shadow-2xl hover-scale" style={{ color: '#581c87' }}>
              <h3 className="text-3xl md:text-5xl font-bold leading-tight whitespace-nowrap animate-blink text-center" dir={dir}>
                {t.home.impactMessage}
              </h3>
            </div>
          </div>
          
          {/* Supporting Messages */}
          <div className="max-w-4xl mx-auto mb-12 space-y-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 shadow-xl hover-scale border border-white/30">
              <p className="text-2xl md:text-3xl font-bold whitespace-nowrap text-center" style={{ color: '#581c87' }} dir={dir}>
                {language === 'en' ? (
                  <>
                    Join us today — <span className="text-accent animate-pulse" style={{ color: '#f97316' }}>BE OUR AMBASSADOR</span> Your donation or involvement can help a family breathe again.
                  </>
                ) : (
                  t.home.supportMessage
                )}
              </p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 shadow-xl hover-scale border border-white/30">
              <p className="text-xl md:text-2xl font-semibold text-center" style={{ color: '#581c87' }} dir={language === 'en' ? 'ltr' : 'rtl'}>
                {t.home.professionalMessage}
              </p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 shadow-xl hover-scale border border-white/30">
              <p className="text-xl md:text-2xl font-semibold animate-blink text-center" style={{ color: '#f97316' }} dir={language === 'en' ? 'ltr' : 'rtl'}>
                {t.home.kindnessMessage}
              </p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-scale-in" style={{ animationDelay: '0.6s' }}>
            <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 font-bold text-2xl px-12 py-6 shadow-2xl animate-blink border-4 border-white">
              <Link to="/donate">
                {t.nav.donateNow}
                <Heart className="ms-2 h-6 w-6 fill-red-500 text-red-500" />
              </Link>
            </Button>
            <Button size="lg" asChild className="bg-white hover:bg-white/90 font-bold text-lg px-10 py-6 shadow-2xl hover-scale" style={{ color: '#581c87' }}>
              <Link to="/contact">
                {t.hero.getHelp}
                <ArrowRight className="ms-2 h-6 w-6" />
              </Link>
            </Button>
            <Button
              size="lg"
              asChild
              className="bg-accent hover:bg-accent/90 font-bold text-lg px-10 py-6 shadow-2xl hover-scale animate-blink" style={{ color: '#581c87' }}
            >
              <Link to="/volunteers">
                {t.hero.volunteer}
                <Heart className="ms-2 h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
