import { Stethoscope, ArrowRight, ArrowLeft, Heart, Pill, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function MedicalDimension() {
  const { language } = useLanguage();
  const isRtl = language === 'he' || language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-10 sm:py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gradient-bg.jpg')] opacity-5 bg-cover bg-center" />
        
        <div className="container relative">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-6 transition-colors">
            <BackArrow className="h-4 w-4" />
            {language === 'en' ? 'Back to Palliative Care Center' : 'חזרה למרכז הטיפול הפליאטיבי'}
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-sage-600 text-white rounded-2xl">
                <Stethoscope className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                🩺 {language === 'en' ? 'The Medical Dimension' : 'הממד הרפואי'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Body & Comfort – Relief from pain and physical symptoms'
                : 'גוף ונוחות – הקלה על כאב ותסמינים פיזיים'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-sage-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Medical Dimension' : 'מטרת הממד הרפואי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The medical dimension in palliative care focuses on relieving physical symptoms and improving the patient\'s physical quality of life. The goal is not to cure the disease, but to alleviate bodily suffering and allow the patient to experience comfort as much as possible.'
                  : 'הממד הרפואי בטיפול הפליאטיבי עוסק בהקלה על תסמינים פיזיים ובשיפור איכות החיים הפיזית של המטופל. המטרה היא לא לרפא את המחלה, אלא להקל על הסבל הגופני ולאפשר למטופל לחוות נוחות ככל האפשר.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Treatment focuses on pain management, relief from shortness of breath, nausea, fatigue, and other symptoms that affect daily functioning.'
                  : 'הטיפול מתמקד בניהול כאב, הקלה על קוצר נשימה, בחילות, עייפות ותסמינים נוספים שמשפיעים על תפקוד יומיומי.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-sage-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-sage-50">
                <div className="flex items-center gap-3">
                  <Pill className="h-8 w-8 text-sage-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Pain Management' : 'ניהול כאב'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <p className="font-semibold text-sage-800">
                  {language === 'en' ? 'Pain is one of the central symptoms to address:' : 'כאב הוא אחד התסמינים המרכזיים שיש לטפל בו:'}
                </p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Use of pain medications (opioids, non-steroidal analgesics)' : 'שימוש בתרופות משככות כאב (אופיאטים, משככי כאב לא-סטרואידים)'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Complementary treatments such as physiotherapy, medical massage, acupuncture' : 'טיפולים משלימים כמו פיזיותרפיה, עיסוי רפואי, דיקור סיני'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Personalized adjustment of dosage and medication types according to patient needs' : 'התאמה אישית של מינון וסוגי תרופות לפי צרכי המטופל'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-sage-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-sage-50">
                <div className="flex items-center gap-3">
                  <Activity className="h-8 w-8 text-sage-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Managing Other Symptoms' : 'ניהול תסמינים נוספים'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>{language === 'en' ? 'Shortness of breath:' : 'קוצר נשימה:'}</strong> {language === 'en' ? 'Oxygen therapy, bronchodilators, breathing techniques' : 'טיפול בחמצן, תרופות מרחיבות סימפונות, טכניקות נשימה'}
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>{language === 'en' ? 'Nausea and vomiting:' : 'בחילות והקאות:'}</strong> {language === 'en' ? 'Anti-nausea medications, dietary adjustments' : 'תרופות נגד בחילות, התאמת תזונה'}
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>{language === 'en' ? 'Fatigue:' : 'עייפות:'}</strong> {language === 'en' ? 'Energy management, improving sleep patterns' : 'ניהול אנרגיה, שיפור דפוסי שינה'}
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>{language === 'en' ? 'Pressure sores:' : 'פצעי לחץ:'}</strong> {language === 'en' ? 'Wound care and management, complication prevention' : 'טיפול וניהול פצעים, מניעת סיבוכים'}
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Key Principles Card */}
          <Card className="border-sage-200 bg-sage-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo flex items-center gap-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <Heart className="h-8 w-8 text-sage-600" />
                {language === 'en' ? 'Key Principles in Palliative Medical Care' : 'עקרונות מרכזיים בטיפול הרפואי הפליאטיבי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ {language === 'en' ? 'Holistic Approach' : 'גישה הוליסטית'}</h3>
                  <p>{language === 'en' ? 'Treatment focuses not only on the body, but also on emotions, spirit, and family' : 'הטיפול אינו מתמקד רק בגוף, אלא גם ברגש, בנפש ובמשפחה'}</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ {language === 'en' ? 'Preventing Suffering' : 'מניעת סבל'}</h3>
                  <p>{language === 'en' ? 'The goal is to prevent pain and symptoms before they appear or worsen' : 'המטרה היא למנוע כאב ותסמינים לפני שהם מופיעים או מחמירים'}</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ {language === 'en' ? 'Personalization' : 'התאמה אישית'}</h3>
                  <p>{language === 'en' ? 'Each patient receives treatment tailored to their unique needs' : 'כל מטופל מקבל טיפול מותאם לצרכיו הייחודיים'}</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ {language === 'en' ? 'Teamwork' : 'עבודת צוות'}</h3>
                  <p>{language === 'en' ? 'Collaboration between doctors, nurses, physiotherapists, and other caregivers' : 'שיתוף פעולה בין רופאים, אחיות, פיזיותרפיסטים ומטפלים נוספים'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white font-assistant text-lg px-8">
                {language === 'en' ? 'Back to All Dimensions' : 'חזרה לכל הממדים'}
                <BackArrow className={`${isRtl ? 'mr-2' : 'ml-2'} h-5 w-5`} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* News Ticker */}
      <NewsTicker />
    </div>
  );
}
