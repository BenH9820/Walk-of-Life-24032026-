import { Sparkles, ArrowRight, ArrowLeft, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function SpiritualDimension() {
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
              <div className="p-4 bg-gold-600 text-white rounded-2xl">
                <Sparkles className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                🕊️ {language === 'en' ? 'The Spiritual Dimension' : 'הממד הרוחני'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Meaning & Inner Peace – Searching for purpose and meaning'
                : 'משמעות ושלווה פנימית – חיפוש אחר תכלית ומשמעות'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-gold-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Spiritual Dimension' : 'מטרת הממד הרוחני'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The spiritual dimension in palliative care deals with the search for meaning, purpose, and inner peace. This is the dimension that helps the patient cope with deep existential questions: "Why is this happening to me?", "What is the meaning of my life?", "What will happen after?".'
                  : 'הממד הרוחני בטיפול הפליאטיבי עוסק בחיפוש אחר משמעות, תכלית ושלווה פנימית. זהו המימד שעוזר למטופל להתמודד עם שאלות קיומיות עמוקות: "למה זה קורה לי?", "מה המשמעות של חיי?", "מה יקרה אחרי?".'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Spiritual support is not limited to a specific religion – it includes religious, philosophical, existential, or personal guidance, according to each person\'s beliefs and values.'
                  : 'הליווי הרוחני אינו מוגבל לדת מסוימת – הוא כולל ליווי דתי, פילוסופי, אקזיסטנציאלי או אישי, בהתאם לאמונות ולערכים של כל אדם.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-gold-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gold-50">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-gold-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Central Spiritual Questions' : 'שאלות רוחניות מרכזיות'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-3 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>{language === 'en' ? '"What is the meaning of my life? Have I done enough?"' : '"מה המשמעות של חיי? האם עשיתי מספיק?"'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>{language === 'en' ? '"Is there life after death?"' : '"האם יש חיים אחרי המוות?"'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>{language === 'en' ? '"How can I find peace with myself?"' : '"איך אני יכול/ה למצוא שלום עם עצמי?"'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>{language === 'en' ? '"What do I want to leave behind?"' : '"מה אני רוצה להשאיר אחרי?"'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-gold-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gold-50">
                <div className="flex items-center gap-3">
                  <Star className="h-8 w-8 text-gold-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Methods of Spiritual Support' : 'דרכי ליווי רוחני'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Conversations with a rabbi, priest, imam, or spiritual counselor' : 'שיחות עם רב, כומר, אימאם או יועץ רוחני'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Prayer, meditation, reading sacred texts' : 'תפילה, מדיטציה, קריאת טקסטים קדושים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Writing letters, emotional wills, recording messages' : 'כתיבת מכתבים, צוואה רגשית, הקלטת מסרים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Rituals of forgiveness, reconciliation, and expressing gratitude' : 'טקסי סליחה, פיוס, וביטוי תודה'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Spiritual Dimensions Card */}
          <Card className="border-gold-200 shadow-lg">
            <CardHeader className="bg-gold-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Spiritual Dimensions in Palliative Care' : 'מימדים רוחניים בטיפול פליאטיבי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🙏</span>
                    {language === 'en' ? 'Searching for Meaning' : 'חיפוש משמעות'}
                  </h3>
                  <p>{language === 'en' ? 'Helping the patient find meaning in their suffering and life, even in the hardest moments. This can be through religious faith, personal values, or contribution to others.' : 'עזרה למטופל למצוא משמעות בסבלו ובחייו, גם ברגעים הקשים ביותר. זה יכול להיות דרך אמונה דתית, ערכים אישיים, או תרומה לאחרים.'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🕊️</span>
                    {language === 'en' ? 'Searching for Peace and Inner Tranquility' : 'חיפוש שלווה ושלום פנימי'}
                  </h3>
                  <p>{language === 'en' ? 'Supporting the patient in a process of acceptance, forgiveness (of themselves and others), and finding inner peace as life approaches its end.' : 'ליווי המטופל בתהליך של קבלה, סליחה (לעצמו ולאחרים), ומציאת שלווה פנימית לקראת סוף החיים.'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💫</span>
                    {language === 'en' ? 'Connection to Faith and Tradition' : 'קשר עם אמונה ומסורת'}
                  </h3>
                  <p>{language === 'en' ? 'Strengthening the connection to religious faith, performing meaningful rituals, and preserving traditions important to the patient.' : 'חיזוק הקשר עם האמונה הדתית, ביצוע טקסים משמעותיים, ושמירה על מסורות חשובות למטופל.'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📖</span>
                    {language === 'en' ? 'Legacy and Remembrance' : 'מורשת והנצחה'}
                  </h3>
                  <p>{language === 'en' ? 'Creating a spiritual legacy – life stories, letters to family, recordings, emotional wills, or a meaningful project that will leave a mark.' : 'יצירת מורשת רוחנית – סיפורי חיים, מכתבים למשפחה, הקלטות, צוואה רגשית, או פרויקט משמעותי שישאיר חותם.'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Principles Card */}
          <Card className="border-gold-200 bg-gold-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ✨ {language === 'en' ? 'Principles of Spiritual Support' : 'עקרונות הליווי הרוחני'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🌟</span>
                <div>
                  <strong className="text-gold-800">{language === 'en' ? 'Respect for the Patient\'s Beliefs:' : 'כבוד לאמונת המטופל:'}</strong>
                  <p className="mt-1">{language === 'en' ? 'Spiritual support is provided according to the patient\'s own beliefs, values, and traditions – not according to the caregiver\'s beliefs.' : 'הליווי הרוחני נעשה בהתאם לאמונות, לערכים ולמסורות של המטופל עצמו – לא על פי האמונות של המלווה.'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🤲</span>
                <div>
                  <strong className="text-gold-800">{language === 'en' ? 'Non-Judgmental:' : 'אי-שיפוטיות:'}</strong>
                  <p className="mt-1">{language === 'en' ? 'Every person deserves to find their own spiritual path, without judgment or coercion.' : 'כל אדם זכאי למצוא את דרכו הרוחנית שלו, ללא שיפוט או כפייה.'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🕯️</span>
                <div>
                  <strong className="text-gold-800">{language === 'en' ? 'Making Space for Questions:' : 'מתן מקום לשאלות:'}</strong>
                  <p className="mt-1">{language === 'en' ? 'Allowing the patient to ask difficult questions, express doubts, and search for answers in their own way.' : 'לאפשר למטופל לשאול שאלות קשות, לבטא ספקות, ולחפש תשובות בדרכו שלו.'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-gold-600 hover:bg-gold-700 text-white font-assistant text-lg px-8">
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
