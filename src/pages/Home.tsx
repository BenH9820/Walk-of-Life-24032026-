import { Heart, Users, Award, ArrowRight, HandHeart, Sparkles, Brain, UserCircle, HelpingHand, Star, BookOpen, Database, ExternalLink, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import PatientJourneyWizard from '@/components/PatientJourneyWizard';
import ImpactCounter from '@/components/ImpactCounter';
import heroTeam from '@/assets/hero-team.jpg';
import gradientBg from '@/assets/gradient-bg.jpg';
import donationQR from '@/assets/donation-qr.png';
import volunteerQR from '@/assets/volunteer-qr.png';
import donationQREnglish from '@/assets/donation-qr-en.png';
import volunteerQREnglish from '@/assets/volunteer-qr-en.png';
import accessibilityLogo from '@/assets/accessibility-logo.png';
import privacyLogo from '@/assets/privacy-logo.png';
import logoHeaderCta from '@/assets/logo-header-cta.png';
import PartnerLogos from '@/components/PartnerLogos';
import HomeContactForm from '@/components/HomeContactForm';
import wishFulfillmentBg from '@/assets/wish-fulfillment-bg.jpg';
import volunteersBg from '@/assets/volunteers-bg.jpg';
import careGapBg from '@/assets/care-gap-bg.jpg';
import servicesImage from '@/assets/services-image.jpg';
import momentsVideo1 from '@/assets/moments-video-1.mp4';
import momentsVideo2 from '@/assets/moments-video-2.mp4';
export default function Home() {
  const {
    t,
    language,
    dir
  } = useLanguage();
  return <div className="flex flex-col">
      {/* Hero Section - Full screen with image background */}
      <section className="relative min-h-[100svh] flex items-center justify-center" style={{
      backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${heroTeam})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
        {/* Accessibility and Privacy Badges */}
        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 flex gap-2 sm:gap-3">
          <Link to="/accessibility" className="flex flex-col items-center gap-0.5 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105" aria-label={language === 'he' ? 'הצהרת נגישות' : 'Accessibility'}>
            <img src={accessibilityLogo} alt={language === 'he' ? 'הצהרת נגישות' : 'Accessibility Statement'} className="w-6 h-6 sm:w-8 sm:h-8" />
            <span className="text-[8px] sm:text-[9px] font-bold text-[#006666] text-center leading-tight">
              {language === 'he' ? 'הצהרת נגישות' : language === 'ru' ? 'Доступность' : language === 'ar' ? 'إمكانية الوصول' : language === 'fr' ? 'Accessibilité' : 'Accessibility'}
            </span>
          </Link>
          
          <Link to="/privacy" className="flex flex-col items-center gap-0.5 bg-white/90 backdrop-blur-sm p-1.5 sm:p-2 rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105" aria-label={language === 'he' ? 'הצהרת פרטיות מידע' : 'Privacy Policy'}>
            <img src={privacyLogo} alt={language === 'he' ? 'הצהרת פרטיות מידע' : 'Privacy Policy'} className="w-6 h-6 sm:w-8 sm:h-8" />
            <span className="text-[8px] sm:text-[9px] font-bold text-[#006666] text-center leading-tight">
              {language === 'he' ? 'הצהרת פרטיות' : language === 'ru' ? 'Конфиденциальность' : language === 'ar' ? 'الخصوصية' : language === 'fr' ? 'Confidentialité' : 'Privacy'}
            </span>
          </Link>
        </div>
        
        {/* Hero Content Overlay */}
        <div className="container text-center z-10 px-4 sm:px-6 md:px-8 max-w-4xl absolute inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] sm:bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] md:bottom-2 lg:bottom-4 xl:bottom-6">
          {/* Main Description */}
          <div className="animate-fade-in mb-6 sm:mb-8">
            <p className="text-white/95 text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
              {language === 'he' || !language ? 'העמותה לתמיכה באיכות חייהם וקידום זכויותיהם של מטופלים בגירים (מגיל 18) הנוטים למות ובבני משפחתם, ללא הבדלי דת, מגזר או מגדר.' : language === 'en' ? 'Supporting the quality of life and promoting the rights of adult patients (18+) facing end of life and their families, regardless of religion, sector, or gender.' : language === 'ar' ? 'جمعية لدعم جودة حياة وتعزيز حقوق المرضى البالغين (من 18 عامًا فأكثر) الذين يواجهون نهاية الحياة وأسرهم، بغض النظر عن الدين أو القطاع أو الجنس.' : language === 'ru' ? 'Поддержка качества жизни и продвижение прав взрослых пациентов (18+), находящихся на пороге смерти, и их семей.' : 'העמותה לתמיכה באיכות חייהם וקידום זכויותיהם של מטופלים בגירים (מגיל 18) הנוטים למות ובבני משפחתם, ללא הבדלי דת, מגזר או מגדר.'}
            </p>
          </div>
          
          {/* Animated CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center items-center animate-fade-in" style={{
          animationDelay: '0.3s'
        }}>
            <Button size="lg" asChild className="group bg-primary hover:bg-primary/90 text-white px-6 sm:px-10 py-3 sm:py-5 font-bold text-sm sm:text-lg shadow-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-1 min-w-[160px] sm:min-w-[200px] rounded-full">
              <Link to="/donate" className="flex items-center justify-center gap-2">
                <Heart className="h-4 w-4 sm:h-6 sm:w-6 fill-current transition-transform duration-300 group-hover:scale-110" />
                {t.hero.donate}
              </Link>
            </Button>
            
            <Button size="lg" asChild className="group bg-white hover:bg-white/95 text-primary px-6 sm:px-10 py-3 sm:py-5 font-bold text-sm sm:text-lg shadow-lg hover:shadow-2xl hover:shadow-white/30 transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-1 min-w-[160px] sm:min-w-[200px] rounded-full">
              <Link to="/volunteers" className="flex items-center justify-center gap-2">
                <HandHeart className="h-4 w-4 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:scale-110" />
                {t.hero.volunteer}
              </Link>
            </Button>
            <PatientJourneyWizard />
          </div>
        </div>
      </section>

      {/* Palliative Care Quote Section */}
      <section className="py-10 sm:py-14 md:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-sm sm:text-base md:text-lg font-bold italic text-gray-800 mb-3">
            {language === 'en' ? '"Palliative care is about bringing the person home, even if they won\'t return physically"' : language === 'fr' ? '"Les soins palliatifs consistent à ramener la personne chez elle, même si elle ne reviendra pas physiquement"' : language === 'ar' ? '"الرعاية التلطيفية هي إعادة الإنسان إلى بيته، حتى لو لم يعد جسدياً"' : language === 'ru' ? '"Паллиативная помощь — это возвращение человека домой, даже если он не вернётся физически"' : '"הטיפול הפליאטיבי הוא להחזיר את האדם הביתה, אפילו אם הוא לא יחזור פיזית"'}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-primary">
            {language === 'en' ? 'Cicely Saunders, founder of modern palliative care' : language === 'fr' ? 'Cicely Saunders, fondatrice des soins palliatifs modernes' : language === 'ar' ? 'سيسلي سوندرز، مؤسسة الرعاية التلطيفية الحديثة' : language === 'ru' ? 'Сисели Сондерс, основательница современной паллиативной помощи' : 'סיסלי סאונדרס, מייסדת הטיפול הפליאטיבי המודרני'}
          </p>
        </div>
      </section>

      {/* Impact Counter - 35,000 section */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="container px-5 sm:px-6 md:px-8">
          {/* Statistical Highlight */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-5 sm:p-6 md:p-8 shadow-lg">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-center" style={{
              color: '#581c87'
            }}>35,000</div>
              <p className="text-base sm:text-lg font-semibold text-secondary mb-2 text-center">{t.home.statisticsHighlight}</p>
              <p className="text-sm font-bold text-center" style={{
              color: '#581c87'
            }}>{t.home.statisticsNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview - Responsive */}
      <section className="py-10 sm:py-12 md:py-14 bg-primary/10">
        <div className="container px-5 sm:px-6 md:px-8">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 text-center">{t.home.servicesTitle}</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto text-center" dir={dir}>
              {t.home.servicesSubtitle}
            </p>
          </div>
          
          {/* Mobile: Stack image above grid | Desktop: Side by side */}
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-stretch">
            {/* Image - Full width on mobile, centered */}
            <div className="w-full md:w-1/2 order-first md:order-last">
              <img 
                src={servicesImage} 
                alt="שירותי העמותה" 
                className="w-full h-48 sm:h-56 md:h-full rounded-xl shadow-lg object-cover object-center"
                style={{ maxHeight: '400px' }}
              />
              <p className="text-xs sm:text-sm text-muted-foreground text-center mt-2 font-medium" dir="rtl">
                תודה לאגם בוחבוט המקסימה ולהנהלת הבארבי על תרומתם
              </p>
            </div>
            
            {/* 4 Service Boxes - 2x2 grid */}
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 sm:gap-4 auto-rows-fr">
              <a href="https://wol.org.il/palliative-care" target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="hover-lift h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-5 h-full flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px]" dir={dir}>
                    <HandHeart className="h-7 w-7 sm:h-9 sm:w-9 text-primary mb-2 sm:mb-3" />
                    <h3 className="text-xs sm:text-sm font-semibold text-center leading-tight">ליווי במסע הפליאטיבי למטופלים ומשפחתם</h3>
                    <span className="text-[10px] sm:text-xs text-muted-foreground mt-2">לקרוא עוד</span>
                  </CardContent>
                </Card>
              </a>
              
              <a href="https://wol.org.il/services" target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="hover-lift h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-5 h-full flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px]" dir={dir}>
                    <Heart className="h-7 w-7 sm:h-9 sm:w-9 text-secondary mb-2 sm:mb-3" />
                    <h3 className="text-xs sm:text-sm font-semibold text-center leading-tight">תמיכה אישית, רוחנית, נפשית וחברתית</h3>
                    <span className="text-[10px] sm:text-xs text-muted-foreground mt-2">לקרוא עוד</span>
                  </CardContent>
                </Card>
              </a>
              
              <a href="https://wol.org.il/my-wish" target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="hover-lift h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-5 h-full flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px]" dir={dir}>
                    <Star className="h-7 w-7 sm:h-9 sm:w-9 text-accent mb-2 sm:mb-3" />
                    <h3 className="text-xs sm:text-sm font-semibold text-center leading-tight">הגשמת משאלה</h3>
                    <span className="text-[10px] sm:text-xs text-muted-foreground mt-2">לקרוא עוד</span>
                  </CardContent>
                </Card>
              </a>
              
              <a href="https://wol.org.il/store" target="_blank" rel="noopener noreferrer" className="block h-full">
                <Card className="hover-lift h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-4 sm:p-5 h-full flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px]" dir={dir}>
                    <Database className="h-7 w-7 sm:h-9 sm:w-9 text-primary mb-2 sm:mb-3" />
                    <h3 className="text-xs sm:text-sm font-semibold text-center leading-tight">הנצחה ומורשת דיגיטלית</h3>
                    <span className="text-[10px] sm:text-xs text-muted-foreground mt-2">לקרוא עוד</span>
                  </CardContent>
                </Card>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Cards with Images */}
      <section className="py-6 sm:py-8 md:py-10 bg-white">
        <div className="container px-4 sm:px-6 md:px-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 text-center">אז למה משעול החיים?</h2>
          
          {/* Mobile: Full-width stacked cards | Tablet: 2+1 layout | Desktop: 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            
            {/* Card 1: Care Gap */}
            <Link to="/palliative-care" className="block md:col-span-2 lg:col-span-1">
              <Card className="hover-lift animate-scale-in relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow h-full min-h-[280px] sm:min-h-[300px]">
                {/* Background image - centered for all screens */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url(${careGapBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat'
                  }} 
                />
                <CardContent className="py-6 sm:py-8 px-4 sm:px-6 relative z-10 flex flex-col items-center justify-center h-full">
                  <Users className="h-8 w-8 sm:h-10 sm:w-10 text-primary mb-3 sm:mb-4" />
                  
                  {/* Primary KPI - Responsive sizing */}
                  <div className="min-h-[48px] sm:min-h-[56px] flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl font-black leading-none tracking-tight tabular-nums text-destructive">
                      33,988
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold mt-2 sm:mt-3 text-center" style={{ color: '#581c87' }}>
                    {t.home.patientsWithoutCare}
                  </p>
                  
                  {/* Supporting stats - Responsive layout */}
                  <div className="mt-4 sm:mt-5 w-full max-w-xs space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between items-center px-2 sm:px-3">
                      <span className="font-semibold">{t.home.receivingCare}</span>
                      <span className="font-bold text-primary">1,012</span>
                    </div>
                    <div className="bg-primary/10 rounded p-2">
                      <p className="font-bold text-xs sm:text-sm text-center" style={{ color: '#581c87' }}>
                        {t.home.coverageRate}
                      </p>
                    </div>
                    <p className="font-bold text-xs sm:text-sm text-center" style={{ color: '#581c87' }}>
                      {t.home.noCareStat}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            {/* Card 2: Volunteers */}
            <Link to="/volunteers" className="block">
              <Card className="hover-lift animate-scale-in relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow h-full min-h-[280px] sm:min-h-[300px]" style={{ animationDelay: '0.1s' }}>
                {/* Background image - centered for all screens */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url(${volunteersBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat'
                  }} 
                />
                <CardContent className="py-6 sm:py-8 px-4 sm:px-6 relative z-10 flex flex-col items-center justify-center h-full">
                  <Heart className="h-8 w-8 sm:h-10 sm:w-10 text-secondary mb-3 sm:mb-4" />
                  
                  {/* Primary KPI - Responsive sizing */}
                  <div className="min-h-[48px] sm:min-h-[56px] flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl font-black leading-none tracking-tight tabular-nums text-secondary">
                      130+
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold mt-2 sm:mt-3 text-center text-secondary">
                    {t.home.volunteersTitle}
                  </p>
                  
                  {/* Supporting stats - Responsive layout */}
                  <div className="mt-4 sm:mt-5 w-full max-w-xs space-y-1 text-xs sm:text-sm text-center" style={{ color: '#581c87' }}>
                    <p className="font-bold">{t.home.projectedActivity}</p>
                    <p className="font-semibold">{t.home.newPatients}</p>
                    <p className="font-semibold">{t.home.caregiverRotations}</p>
                    <p className="font-semibold">{t.home.familiesSupport}</p>
                    <p className="font-semibold">{t.home.lastWishesFulfilled}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            {/* Card 3: Moments of Light */}
            <Link to="/moments-of-light" className="block">
              <Card className="hover-lift animate-scale-in relative overflow-hidden cursor-pointer hover:shadow-lg transition-shadow h-full min-h-[280px] sm:min-h-[300px]" style={{ animationDelay: '0.2s' }}>
                {/* Background image - centered for all screens */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url(${wishFulfillmentBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat'
                  }} 
                />
                <CardContent className="py-6 sm:py-8 px-4 sm:px-6 relative z-10 flex flex-col items-center justify-center h-full">
                  <Award className="h-8 w-8 sm:h-10 sm:w-10 text-accent mb-3 sm:mb-4" />
                  
                  {/* Primary KPI - Responsive sizing */}
                  <div className="min-h-[48px] sm:min-h-[56px] flex items-center justify-center">
                    <span className="text-4xl sm:text-5xl font-black leading-none tracking-tight tabular-nums text-accent">
                      50+
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold mt-2 sm:mt-3 text-center" style={{ color: '#581c87' }}>
                    {t.home.achievement2024}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* QR Codes Section */}
      <section className="py-8 sm:py-10 md:py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="container max-w-4xl mx-auto px-5 sm:px-6 text-center">
          {/* QR Codes */}
          <div className="flex flex-row gap-8 sm:gap-12 justify-center items-start">
            <div className="flex flex-col items-center">
              <p className="text-xs sm:text-sm font-bold mb-3 text-secondary">{t.hero.volunteerQRText}</p>
              <a href={language === 'en' ? 'https://en.wol.org.il/volunteering' : 'https://www.wol.org.il/volunteering'} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={language === 'en' ? volunteerQREnglish : volunteerQR} alt="QR קוד להתנדבות" className="w-20 h-20 sm:w-24 sm:h-24 bg-white p-1.5 rounded-xl shadow-lg" loading="lazy" />
              </a>
            </div>
            
            <div className="flex flex-col items-center">
              <p className="text-xs sm:text-sm font-bold mb-3 text-primary">{t.hero.donateQRText}</p>
              <a href={language === 'en' ? 'https://en.wol.org.il/donate/' : '/donate'} target={language === 'en' ? '_blank' : '_self'} rel={language === 'en' ? 'noopener noreferrer' : undefined} className="hover:opacity-80 transition-opacity">
                <img src={language === 'en' ? donationQREnglish : donationQR} alt="QR קוד לתרומה" className="w-20 h-20 sm:w-24 sm:h-24 bg-white p-1.5 rounded-xl shadow-lg" loading="lazy" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* Moments of Light Video Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary/10">
        <div className="container px-3 sm:px-4 md:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12" style={{
          color: '#581c87'
        }}>
            רגעים של אור
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto mb-8 sm:mb-12">
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
              <video src={momentsVideo1} className="w-full h-full object-contain" controls preload="metadata" playsInline />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
              <video src={momentsVideo2} className="w-full h-full object-contain" controls preload="metadata" playsInline />
            </div>
          </div>
          
          <div className="text-center">
            <Button size="lg" asChild className="font-bold text-lg px-8 py-6 shadow-xl hover-scale">
              <Link to="/moments-of-light">
                לגלות עוד רגעים של אושר
                <Sparkles className="ms-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Impact Counter */}
      <ImpactCounter />

      {/* Partner Logos */}
      <PartnerLogos />

      {/* Contact Form Section */}
      <HomeContactForm />
    </div>;
}