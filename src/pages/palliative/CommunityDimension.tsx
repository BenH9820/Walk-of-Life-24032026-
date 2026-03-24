import { Globe, ArrowRight, HandHeart, Network } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CommunityDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-emerald-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-emerald-600 text-white rounded-2xl">
                <Globe className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-emerald-900 font-heebo">
                🌍 הממד הקהילתי
              </h1>
            </div>
            <p className="text-xl text-emerald-700 font-assistant leading-relaxed">
              חמלה בקהילה – תמיכה חברתית ומעורבות קהילתית
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-emerald-200 shadow-lg">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-2xl text-emerald-900 font-heebo">
                מטרת הממד הקהילתי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד הקהילתי בטיפול הפליאטיבי עוסק בחיבור בין המטופל, משפחתו לבין הקהילה הרחבה. מחלה קשה עלולה ליצור בידוד חברתי, ואילו מעורבות קהילתית יכולה לספק תמיכה רגשית, מעשית וחברתית משמעותית.
              </p>
              <p className="font-semibold text-emerald-800">
                הליווי כולל מתנדבים קהילתיים, קבוצות תמיכה, פעילויות חברתיות, וחיבור למשאבים קהילתיים.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-emerald-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-emerald-50">
                <div className="flex items-center gap-3">
                  <HandHeart className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-xl font-heebo">מתנדבים קהילתיים</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <p className="font-semibold text-emerald-800 mb-3">מתנדבים יכולים לספק:</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>ליווי והקשבה – ביקורים, שיחות, נוכחות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>עזרה מעשית – קניות, ליווי לרופא, משלוחים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>פעילויות פנאי – מוזיקה, אמנות, קריאה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>תמיכה למשפחה – הקלה בעומס</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-emerald-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-emerald-50">
                <div className="flex items-center gap-3">
                  <Network className="h-8 w-8 text-emerald-600" />
                  <CardTitle className="text-xl font-heebo">משאבים קהילתיים</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>עמותות תמיכה במחלות ספציפיות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>קבוצות תמיכה קהילתיות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>מרכזים קהילתיים ומועדוני יום</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>ארגוני סיוע חברתי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-1">•</span>
                    <span>קהילות דתיות ורוחניות</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Community Benefits Card */}
          <Card className="border-emerald-200 shadow-lg">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-2xl text-emerald-900 font-heebo">
                היתרונות של מעורבות קהילתית
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💚</span>
                    הפחתת בידוד
                  </h3>
                  <p>חיבור חברתי מפחית תחושת בדידות ומשפר רווחה רגשית</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🤲</span>
                    תמיכה מעשית
                  </h3>
                  <p>עזרה בחיי היום-יום מקלה על המשפחה ועל המטופל</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🌟</span>
                    תחושת שייכות
                  </h3>
                  <p>הרגשה שהקהילה דואגת ותומכת מחזקת את המטופל</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-emerald-200">
                  <h3 className="font-bold text-emerald-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📚</span>
                    גישה למשאבים
                  </h3>
                  <p>הקהילה יכולה להפנות למשאבים נוספים שלא היו ידועים</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Activities Card */}
          <Card className="border-emerald-200 bg-emerald-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-emerald-900 font-heebo">
                ✨ פעילויות קהילתיות אפשריות
              </CardTitle>
            </CardHeader>
            <CardContent className="font-assistant text-lg">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🎵</div>
                  <strong className="text-emerald-800">מוזיקה</strong>
                  <p className="text-sm mt-1">ערבי זמר, הופעות, שירה משותפת</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🎨</div>
                  <strong className="text-emerald-800">אמנות</strong>
                  <p className="text-sm mt-1">סדנאות יצירה, ציור, פיסול</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">📖</div>
                  <strong className="text-emerald-800">קריאה</strong>
                  <p className="text-sm mt-1">קבוצות קריאה, סיפורים, שירה</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🌿</div>
                  <strong className="text-emerald-800">טבע</strong>
                  <p className="text-sm mt-1">טיולים, גינון, טיפול בבעלי חיים</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🍳</div>
                  <strong className="text-emerald-800">בישול</strong>
                  <p className="text-sm mt-1">הכנת ארוחות, סדנאות בישול</p>
                </div>
                
                <div className="p-4 bg-white rounded-lg border border-emerald-200 text-center">
                  <div className="text-3xl mb-2">🧘</div>
                  <strong className="text-emerald-800">תנועה</strong>
                  <p className="text-sm mt-1">יוגה, מדיטציה, תרגילי הרפיה</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white font-assistant text-lg px-8">
                חזרה לכל הממדים
                <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}