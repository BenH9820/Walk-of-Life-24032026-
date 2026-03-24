import { Brain, ArrowRight, ArrowLeft, MessageSquare, Ear } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function CognitiveDimension() {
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
              <div className="p-4 bg-indigo-600 text-white rounded-2xl">
                <Brain className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                🧠 {language === 'en' ? 'Cognitive & Communication Dimension' : 'הממד הקוגניטיבי והתקשורת'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Speaking Without Words – Communication when language fades'
                : 'דיבור ללא מילים – תקשורת כאשר השפה נעלמת'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-indigo-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Cognitive & Communication Dimension' : 'מטרת הממד הקוגניטיבי והתקשורת'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The cognitive and communication dimension in palliative care deals with situations where the patient has difficulty communicating in language – due to dementia, stroke, neurological diseases, or cognitive symptoms. In these situations, it is important to find alternative ways to communicate and understand the patient\'s needs.'
                  : 'הממד הקוגניטיבי והתקשורת בטיפול הפליאטיבי עוסק במצבים שבהם המטופל מתקשה לתקשר בשפה – עקב דמנציה, שבץ, מחלות נוירולוגיות, או תסמינים קוגניטיביים. במצבים אלו, חשוב למצוא דרכים חלופיות לתקשורת ולהבין את צרכי המטופל.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Support includes using non-verbal communication, assistive technologies, and deep listening skills.'
                  : 'הליווי כולל שימוש בתקשורת לא-מילולית, טכנולוגיות עזר, ומיומנויות הקשבה עמוקה.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-indigo-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-indigo-50">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-8 w-8 text-indigo-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Non-Verbal Communication' : 'תקשורת לא-מילולית'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <p className="font-semibold text-indigo-800 mb-3">{language === 'en' ? 'Alternative communication methods:' : 'דרכי תקשורת חלופיות:'}</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Body language – touch, hugging, holding hands' : 'שפת גוף – מגע, חיבוק, אחיזת יד'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Facial expressions – smiling, eye contact' : 'הבעות פנים – חיוך, מבט עיניים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Voice – tone of speech, music, singing' : 'קול – נימת דיבור, מוזיקה, שירה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Movement – postures, gestures, signals' : 'תנועה – תנוחות, מחוות, אותות'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-indigo-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-indigo-50">
                <div className="flex items-center gap-3">
                  <Ear className="h-8 w-8 text-indigo-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Deep Listening' : 'הקשבה עמוקה'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <p className="font-semibold text-indigo-800 mb-3">{language === 'en' ? 'Listening techniques:' : 'טכניקות הקשבה:'}</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Full presence – being there without distractions' : 'נוכחות מלאה – להיות שם ללא הסחות דעת'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Reading emotions – understanding what\'s behind the words' : 'קריאת רגשות – להבין מה מאחורי המילים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Validation – acknowledging and recognizing feelings' : 'אימות – לאשר ולהכיר ברגשות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Patience – giving time for communication' : 'סבלנות – לתת זמן לתקשורת'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Communication Challenges Card */}
          <Card className="border-indigo-200 shadow-lg">
            <CardHeader className="bg-indigo-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Communication Challenges and Solutions' : 'אתגרי תקשורת ופתרונות'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🧠</span>
                    {language === 'en' ? 'Dementia and Confusion' : 'דמנציה ובלבול'}
                  </h3>
                  <p className="mb-2"><strong>{language === 'en' ? 'The challenge:' : 'האתגר:'}</strong> {language === 'en' ? 'The patient doesn\'t remember, repeats themselves, or doesn\'t recognize family members' : 'המטופל לא זוכר, חוזר על עצמו, או לא מזהה בני משפחה'}</p>
                  <p className="text-sm text-muted-foreground">
                    → {language === 'en' ? 'Solution: Simple communication, familiar music, family photos, maintaining a routine' : 'פתרון: תקשורת פשוטה, מוזיקה מוכרת, תמונות משפחה, שמירה על שגרה קבועה'}
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🗣️</span>
                    {language === 'en' ? 'Loss of Speech Ability' : 'אובדן יכולת דיבור'}
                  </h3>
                  <p className="mb-2"><strong>{language === 'en' ? 'The challenge:' : 'האתגר:'}</strong> {language === 'en' ? 'Stroke, neurological diseases, or symptoms that prevent speech' : 'שבץ, מחלות נוירולוגיות, או תסמינים שמונעים דיבור'}</p>
                  <p className="text-sm text-muted-foreground">
                    → {language === 'en' ? 'Solution: Communication boards, assistive technologies, sign language, eye communication' : 'פתרון: לוחות תקשורת, טכנולוגיות עזר, שפת סימנים, תקשורת עיניים'}
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😶</span>
                    {language === 'en' ? 'Withdrawal and Silence' : 'שקיעה ושתיקה'}
                  </h3>
                  <p className="mb-2"><strong>{language === 'en' ? 'The challenge:' : 'האתגר:'}</strong> {language === 'en' ? 'The patient withdraws into themselves, doesn\'t respond, seems "absent"' : 'המטופל נסוג לתוך עצמו, לא מגיב, נראה "נעדר"'}</p>
                  <p className="text-sm text-muted-foreground">
                    → {language === 'en' ? 'Solution: Calm presence, gentle touch, reading stories or soft singing, not giving up on connection' : 'פתרון: נוכחות רגועה, מגע עדין, קריאת סיפורים או שירה רכה, לא לוותר על קשר'}
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😖</span>
                    {language === 'en' ? 'Expressing Pain Without Words' : 'ביטוי כאב ללא מילים'}
                  </h3>
                  <p className="mb-2"><strong>{language === 'en' ? 'The challenge:' : 'האתגר:'}</strong> {language === 'en' ? 'How do you know if the patient is suffering when they can\'t say?' : 'איך לדעת אם המטופל סובל כשהוא לא יכול לומר?'}</p>
                  <p className="text-sm text-muted-foreground">
                    → {language === 'en' ? 'Solution: Measuring pain by facial expressions, body position, sounds, sudden changes' : 'פתרון: מדידת כאב לפי הבעות פנים, תנוחת גוף, קולות, שינויים פתאומיים'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Communication Tools Card */}
          <Card className="border-indigo-200 bg-indigo-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                🛠️ {language === 'en' ? 'Communication Tools and Assistive Technologies' : 'כלי תקשורת וטכנולוגיות עזר'}
              </CardTitle>
            </CardHeader>
            <CardContent className="font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-indigo-800 text-xl">{language === 'en' ? 'Simple Tools:' : 'כלים פשוטים:'}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">📋</span>
                      <div>
                        <strong>{language === 'en' ? 'Communication Boards' : 'לוחות תקשורת'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'Pictures, symbols, words to choose from' : 'תמונות, סמלים, מילים לבחירה'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">🎵</span>
                      <div>
                        <strong>{language === 'en' ? 'Music' : 'מוזיקה'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'Familiar songs from the past' : 'שירים מוכרים מהעבר'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">📷</span>
                      <div>
                        <strong>{language === 'en' ? 'Family Photos' : 'תמונות משפחה'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'Albums, videos' : 'אלבומים, סרטונים'}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-bold text-indigo-800 text-xl">{language === 'en' ? 'Assistive Technologies:' : 'טכנולוגיות עזר:'}</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">💻</span>
                      <div>
                        <strong>{language === 'en' ? 'Communication Apps' : 'אפליקציות תקשורת'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'Advanced communication software' : 'תוכנות מתקדמות לתקשורת'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">🔊</span>
                      <div>
                        <strong>{language === 'en' ? 'Amplification Devices' : 'מכשירי הגברה'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'For hearing impairments' : 'לליקויי שמיעה'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">👁️</span>
                      <div>
                        <strong>{language === 'en' ? 'Eye Tracking Devices' : 'מכשירי מעקב עיניים'}</strong>
                        <p className="text-sm mt-1">{language === 'en' ? 'Communication through the eyes' : 'תקשורת דרך העיניים'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white font-assistant text-lg px-8">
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
