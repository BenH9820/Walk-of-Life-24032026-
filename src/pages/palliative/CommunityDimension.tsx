import { Globe, ArrowRight, ArrowLeft, HandHeart, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import NewsTicker from '@/components/palliative/NewsTicker';

export default function CommunityDimension() {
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
              <div className="p-4 bg-emerald-600 text-white rounded-2xl">
                <Globe className="h-12 w-12" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                🌍 {language === 'en' ? 'The Community Dimension' : 'הממד הקהילתי'}
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-assistant leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {language === 'en' 
                ? 'Compassion in the Community – Social support and community involvement'
                : 'חמלה בקהילה – תמיכה חברתית ומעורבות קהילתית'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-2 border-emerald-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Purpose of the Community Dimension' : 'מטרת הממד הקהילתי'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              <p>
                {language === 'en'
                  ? 'The community dimension in palliative care deals with connecting the patient and their family to the broader community. Serious illness can create social isolation, while community involvement can provide significant emotional, practical, and social support.'
                  : 'הממד הקהילתי בטיפול הפליאטיבי עוסק בחיבור בין המטופל, משפחתו לבין הקהילה הרחבה. מחלה קשה עלולה ליצור בידוד חברתי, ואילו מעורבות קהילתית יכולה לספק תמיכה רגשית, מעשית וחברתית משמעותית.'}
              </p>
              <p className="font-semibold text-primary">
                {language === 'en'
                  ? 'Support includes community volunteers, support groups, social activities, and connection to community resources.'
                  : 'הליווי כולל מתנדבים קהילתיים, קבוצות תמיכה, פעילויות חברתיות, וחיבור למשאבים קהילתיים.'}
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-emerald-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-emerald-50">
                <div className="flex items-center gap-3">
                  <HandHeart className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Community Volunteers' : 'מתנדבים קהילתיים'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <p className="font-semibold text-emerald-800 mb-3">{language === 'en' ? 'Volunteers can provide:' : 'מתנדבים יכולים לספק:'}</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Companionship and listening – visits, conversations, presence' : 'ליווי והקשבה – ביקורים, שיחות, נוכחות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Practical help – shopping, accompaniment to doctors, deliveries' : 'עזרה מעשית – קניות, ליווי לרופא, משלוחים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Leisure activities – music, art, reading' : 'פעילויות פנאי – מוזיקה, אמנות, קריאה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Family support – relief from caregiving burden' : 'תמיכה למשפחה – הקלה בעומס'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-emerald-50">
                <div className="flex items-center gap-3">
                  <Network className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-xl font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                    {language === 'en' ? 'Community Resources' : 'משאבים קהילתיים'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3" dir={isRtl ? 'rtl' : 'ltr'}>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Disease-specific support organizations' : 'עמותות תמיכה במחלות ספציפיות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Community support groups' : 'קבוצות תמיכה קהילתיות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Community centers and day clubs' : 'מרכזים קהילתיים ומועדוני יום'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Social assistance organizations' : 'ארגוני סיוע חברתי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>{language === 'en' ? 'Religious and spiritual communities' : 'קהילות דתיות ורוחניות'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Community Benefits Card */}
          <Card className="border-emerald-200 shadow-lg">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                {language === 'en' ? 'Benefits of Community Involvement' : 'היתרונות של מעורבות קהילתית'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💚</span>
                    {language === 'en' ? 'Reducing Isolation' : 'הפחתת בידוד'}
                  </h3>
                  <p>{language === 'en' ? 'Social connection reduces loneliness and improves emotional well-being' : 'חיבור חברתי מפחית תחושת בדידות ומשפר רווחה רגשית'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🤲</span>
                    {language === 'en' ? 'Practical Support' : 'תמיכה מעשית'}
                  </h3>
                  <p>{language === 'en' ? 'Help with daily life eases the burden on family and patient' : 'עזרה בחיי היום-יום מקלה על המשפחה ועל המטופל'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🌟</span>
                    {language === 'en' ? 'Sense of Belonging' : 'תחושת שייכות'}
                  </h3>
                  <p>{language === 'en' ? 'Feeling that the community cares and supports strengthens the patient' : 'הרגשה שהקהילה דואגת ותומכת מחזקת את המטופל'}</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📚</span>
                    {language === 'en' ? 'Access to Resources' : 'גישה למשאבים'}
                  </h3>
                  <p>{language === 'en' ? 'The community can connect to additional resources that were not known' : 'הקהילה יכולה להפנות למשאבים נוספים שלא היו ידועים'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Activities Card */}
          <Card className="border-emerald-200 bg-emerald-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground font-heebo" dir={isRtl ? 'rtl' : 'ltr'}>
                ✨ {language === 'en' ? 'Possible Community Activities' : 'פעילויות קהילתיות אפשריות'}
              </CardTitle>
            </CardHeader>
            <CardContent className="font-assistant text-lg" dir={isRtl ? 'rtl' : 'ltr'}>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🎵</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Music' : 'מוזיקה'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Sing-alongs, performances, group singing' : 'ערבי זמר, הופעות, שירה משותפת'}</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🎨</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Art' : 'אמנות'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Creative workshops, painting, sculpture' : 'סדנאות יצירה, ציור, פיסול'}</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">📖</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Reading' : 'קריאה'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Reading groups, stories, poetry' : 'קבוצות קריאה, סיפורים, שירה'}</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🌿</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Nature' : 'טבע'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Walks, gardening, animal therapy' : 'טיולים, גינון, טיפול בבעלי חיים'}</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🍳</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Cooking' : 'בישול'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Meal preparation, cooking workshops' : 'הכנת ארוחות, סדנאות בישול'}</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🧘</div>
                  <strong className="text-emerald-800">{language === 'en' ? 'Movement' : 'תנועה'}</strong>
                  <p className="text-sm mt-1">{language === 'en' ? 'Yoga, meditation, relaxation exercises' : 'יוגה, מדיטציה, תרגילי הרפיה'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-assistant text-lg px-8">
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
