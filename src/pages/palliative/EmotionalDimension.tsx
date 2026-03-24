import { Heart, ArrowRight, ArrowLeft, MessageCircle, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function EmotionalDimension() {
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
              <div className="p-4 bg-lavender-600 text-white rounded-2xl">
                <Heart className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                💬 {language === 'en' ? 'The Emotional Dimension' : 'הממד הרגשי'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Heart & Listening – Emotional and mental support'
                : 'לב והקשבה – תמיכה רגשית ונפשית'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-lavender-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Emotional Dimension' : 'מטרת הממד הרגשי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The emotional dimension in palliative care deals with mental and emotional support for the patient and their family. Serious illness evokes intense emotions such as fear, anger, sadness, guilt, and hope. Emotional support allows the patient to express their feelings, cope with difficulties, and find comfort and meaning.'
                  : 'הממד הרגשי בטיפול הפליאטיבי עוסק בתמיכה נפשית ורגשית למטופל ולמשפחתו. מחלה קשה מעוררת רגשות עזים כמו פחד, כעס, עצב, אשמה ותקווה. הליווי הרגשי מאפשר למטופל לבטא את רגשותיו, להתמודד עם הקושי ולמצוא נחמה ומשמעות.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Treatment includes psychological support, support groups, crisis intervention, and empathetic listening that helps the patient feel they are not alone.'
                  : 'הטיפול כולל ליווי פסיכולוגי, קבוצות תמיכה, טיפול במשבר, והקשבה אמפתית שמאפשרת למטופל לחוש שהוא לא לבד.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-lavender-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-lavender-50">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-8 w-8 text-lavender-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Personal Psychological Support' : 'ליווי פסיכולוגי אישי'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Private sessions with a certified psychologist' : 'שיחות פרטניות עם פסיכולוג/ת מוסמך/ת'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Working on fears, anxieties, and coping with loss' : 'עבודה על פחדים, חרדות והתמודדות עם אובדן'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Strengthening internal resources and mental resilience' : 'חיזוק המשאבים הפנימיים והחוסן הנפשי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Support in making difficult emotional decisions' : 'תמיכה בקבלת החלטות רגשיות קשות'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-lavender-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-lavender-50">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-lavender-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Support Groups' : 'קבוצות תמיכה'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Group support meetings for patients and family members' : 'מפגשי תמיכה קבוצתיים למטופלים ובני משפחה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Sharing experiences and challenges in a safe space' : 'שיתוף חוויות והתמודדויות במרחב בטוח'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Learning from the experience of others on a similar path' : 'למידה מניסיון של אחרים שעברו מסלול דומה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Creating a community of mutual support' : 'יצירת קהילה של תמיכה הדדית'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Emotional Challenges Card */}
          <Card className="border-lavender-200 shadow-lg">
            <CardHeader className="bg-lavender-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Common Emotional Challenges in Palliative Care' : 'אתגרים רגשיים נפוצים בטיפול פליאטיבי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😰 {language === 'en' ? 'Fear and Anxiety' : 'פחד וחרדה'}</h3>
                  <p>{language === 'en' ? 'Fear of the future, pain, death, and loneliness' : 'פחד מהעתיד, מכאב, מהמוות, ומהבדידות'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Treatment: Open conversations, relaxation techniques, medication if needed' : 'טיפול: שיחות פתוחות, טכניקות הרגעה, תרופות במידת הצורך'}</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😢 {language === 'en' ? 'Sadness and Depression' : 'עצב ודיכאון'}</h3>
                  <p>{language === 'en' ? 'Sense of loss, despair, and meaninglessness' : 'תחושת אובדן, יאוש וחוסר משמעות'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Treatment: Psychological support, antidepressants, finding meaning' : 'טיפול: ליווי פסיכולוגי, תרופות נוגדות דיכאון, מציאת משמעות'}</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😤 {language === 'en' ? 'Anger and Frustration' : 'כעס ותסכול'}</h3>
                  <p>{language === 'en' ? 'Anger at the situation, fate, and injustice' : 'כעס על המצב, על הגורל, על חוסר הצדק'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Treatment: Non-judgmental listening, validation of feelings, expression outlets' : 'טיפול: הקשבה ללא שיפוטיות, אימות רגשות, ערוצי ביטוי'}</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">🫂 {language === 'en' ? 'Loneliness' : 'בדידות'}</h3>
                  <p>{language === 'en' ? 'Sense of disconnection, misunderstanding, lack of connection' : 'תחושת ניתוק, אי-הבנה, היעדר קשר'}</p>
                  <p className="text-sm text-muted-foreground">→ {language === 'en' ? 'Treatment: Family connection, support groups, volunteers' : 'טיפול: חיבור למשפחה, קבוצות תמיכה, מתנדבים'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Principles Card */}
          <Card className="border-lavender-200 bg-lavender-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ✨ {language === 'en' ? 'Principles of Emotional Support' : 'עקרונות הליווי הרגשי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💜</span>
                  <div>
                    <strong>{language === 'en' ? 'Empathetic Listening:' : 'הקשבה אמפתית:'}</strong> {language === 'en' ? 'Making space for emotions without judging or advising' : 'לתת מקום לרגשות בלי לשפוט או לייעץ'}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🤝</span>
                  <div>
                    <strong>{language === 'en' ? 'True Presence:' : 'נוכחות אמיתית:'}</strong> {language === 'en' ? 'Being there with the patient, even in the hardest moments' : 'להיות שם עם המטופל, גם ברגעים הקשים'}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌈</span>
                  <div>
                    <strong>{language === 'en' ? 'Realistic Hope:' : 'תקווה מציאותית:'}</strong> {language === 'en' ? 'Balancing acceptance of reality with maintaining hope' : 'לאזן בין קבלת המציאות לבין שמירה על תקווה'}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <strong>{language === 'en' ? 'Focus on the Present:' : 'מיקוד בהווה:'}</strong> {language === 'en' ? 'Helping find meaning in the current moment' : 'לעזור למצוא משמעות ברגע הנוכחי'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-lavender-600 hover:bg-lavender-700 text-white font-assistant text-lg px-8">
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
