import { Users, ArrowRight, ArrowLeft, Home, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function FamilyDimension() {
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
              <div className="p-4 bg-blue-600 text-white rounded-2xl">
                <Users className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                👨‍👩‍👧 {language === 'en' ? 'Family & Caregivers Dimension' : 'ממד המשפחה והמטפלים'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Together on the Journey – Support for family and caregivers'
                : 'יחד במסע – תמיכה למשפחה ולמטפלים'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-blue-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Family & Caregivers Dimension' : 'מטרת ממד המשפחה והמטפלים'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'Family and caregivers are an integral part of the palliative journey. They accompany the patient, provide support, and bear heavy emotional, physical, and financial burdens. The family dimension in palliative care recognizes their importance and provides them with tools, support, and guidance.'
                  : 'משפחה ומטפלים הם חלק בלתי נפרד מהמסע הפליאטיבי. הם מלווים את המטופל, מעניקים תמיכה, ונושאים בעומס רגשי, פיזי וכלכלי כבד. הממד המשפחתי בטיפול הפליאטיבי מכיר בחשיבותם ומספק להם כלים, תמיכה וליווי.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Support includes practical guidance, emotional support, family support groups, and assistance in making difficult decisions.'
                  : 'הליווי כולל הדרכה מעשית, תמיכה רגשית, קבוצות תמיכה למשפחות, וסיוע בקבלת החלטות קשות.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-blue-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-blue-50">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Emotional Support for Family' : 'תמיכה רגשית למשפחה'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Psychological support for family members dealing with loss' : 'ליווי פסיכולוגי לבני משפחה המתמודדים עם אובדן'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Support groups for families and caregivers' : 'קבוצות תמיכה למשפחות ולמטפלים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Emotional preparation for separation' : 'הכנה רגשית לקראת הפרידה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Bereavement support after passing' : 'ליווי באבל לאחר הפטירה'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-blue-50">
                <div className="flex items-center gap-3">
                  <Home className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Practical Training and Guidance' : 'הדרכה והכשרה מעשית'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Training in daily home care for the patient' : 'הדרכה בטיפול יומיומי במטופל בבית'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Training in using medical equipment and medications' : 'הכשרה בשימוש בציוד רפואי ותרופות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Help managing symptoms and communicating with medical staff' : 'עזרה בניהול תסמינים ותקשורת עם צוות רפואי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Information about rights and social assistance' : 'מידע על זכויות וסיוע סוציאלי'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Family Challenges Card */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Challenges for Families and Caregivers' : 'אתגרים של משפחות ומטפלים'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😔</span>
                    {language === 'en' ? 'Emotional Burden' : 'עומס רגשי'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Watching a loved one suffer, feeling helpless, fear of the future' : 'צפייה בסבל של אדם אהוב, תחושת חוסר אונים, פחד מהעתיד'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Solution: Psychological support, support groups, time for breaks' : 'פתרון: ליווי פסיכולוגי, קבוצות תמיכה, זמן להפוגות'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😰</span>
                    {language === 'en' ? 'Physical Burden' : 'עומס פיזי'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? '24/7 nursing care, lifting, feeding, changing diapers' : 'טיפול סיעודי 24/7, הרמה, האכלה, החלפת חיתולים'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Solution: Nursing services, volunteers, respite care' : 'פתרון: שירותי סיעוד, מתנדבים, רספייט (הפוגה)'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💼</span>
                    {language === 'en' ? 'Financial Burden' : 'עומס כלכלי'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Medications, medical equipment, loss of income from work' : 'תרופות, ציוד רפואי, אובדן הכנסה מעבודה'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Solution: Social assistance, national insurance rights, organizations' : 'פתרון: סיוע סוציאלי, זכויות ביטוח לאומי, עמותות'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🤝</span>
                    {language === 'en' ? 'Family Conflicts' : 'קונפליקטים משפחתיים'}
                  </h3>
                  <p className="mb-2">{language === 'en' ? 'Disagreements about treatment, distribution of responsibilities, feelings of guilt' : 'חילוקי דעות על טיפול, חלוקת עומסים, רגשות אשמה'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Solution: Family mediation, coordinated family discussions' : 'פתרון: גישור משפחתי, שיחות משפחתיות מתואמות'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support Services Card */}
          <Card className="border-blue-200 bg-blue-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ✨ {language === 'en' ? 'Support Services for Families' : 'שירותי תמיכה למשפחות'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">📞</span>
                  <div>
                    <strong className="text-blue-800">{language === 'en' ? '24/7 Hotline' : 'קו חם 24/7'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'Advice and support at any hour' : 'ייעוץ ותמיכה בכל שעה'}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">👥</span>
                  <div>
                    <strong className="text-blue-800">{language === 'en' ? 'Support Groups' : 'קבוצות תמיכה'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'Weekly meetings for families' : 'מפגשים שבועיים למשפחות'}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">🏠</span>
                  <div>
                    <strong className="text-blue-800">{language === 'en' ? 'Respite Care' : 'רספייט (הפוגה)'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'Temporary hospitalization or rotating volunteers' : 'אשפוז זמני או מתנדב לסירוגין'}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">💼</span>
                  <div>
                    <strong className="text-blue-800">{language === 'en' ? 'Legal & Financial Guidance' : 'ליווי משפטי וכלכלי'}</strong>
                    <p className="text-sm mt-1">{language === 'en' ? 'Rights, benefits, financial assistance' : 'זכויות, תמיכות, סיוע פיננסי'}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-assistant text-lg px-8">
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
