import { Brain, ArrowRight, MessageSquare, Ear } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CognitiveDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-indigo-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-indigo-700 hover:text-indigo-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-indigo-600 text-white rounded-2xl">
                <Brain className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 font-heebo">
                🧠 הממד הקוגניטיבי והתקשורת
              </h1>
            </div>
            <p className="text-xl text-indigo-700 font-assistant leading-relaxed">
              דיבור ללא מילים – תקשורת כאשר השפה נעלמת
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-indigo-200 shadow-lg">
            <CardHeader className="bg-indigo-50">
              <CardTitle className="text-2xl text-indigo-900 font-heebo">
                מטרת הממד הקוגניטיבי והתקשורת
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד הקוגניטיבי והתקשורת בטיפול הפליאטיבי עוסק במצבים שבהם המטופל מתקשה לתקשר בשפה – עקב דמנציה, שבץ, מחלות נוירולוגיות, או תסמינים קוגניטיביים. במצבים אלו, חשוב למצוא דרכים חלופיות לתקשורת ולהבין את צרכי המטופל.
              </p>
              <p className="font-semibold text-indigo-800">
                הליווי כולל שימוש בתקשורת לא-מילולית, טכנולוגיות עזר, ומיומנויות הקשבה עמוקה.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-indigo-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-indigo-50">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-8 w-8 text-indigo-600" />
                  <CardTitle className="text-xl font-heebo">תקשורת לא-מילולית</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <p className="font-semibold text-indigo-800 mb-3">דרכי תקשורת חלופיות:</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>שפת גוף – מגע, חיבוק, אחיזת יד</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>הבעות פנים – חיוך, מבט עיניים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>קול – נימת דיבור, מוזיקה, שירה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>תנועה – תנוחות, מחוות, אותות</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-indigo-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-indigo-50">
                <div className="flex items-center gap-3">
                  <Ear className="h-8 w-8 text-indigo-600" />
                  <CardTitle className="text-xl font-heebo">הקשבה עמוקה</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <p className="font-semibold text-indigo-800 mb-3">טכניקות הקשבה:</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>נוכחות מלאה – להיות שם ללא הסחות דעת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>קריאת רגשות – להבין מה מאחורי המילים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>אימות – לאשר ולהכיר ברגשות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 mt-1">•</span>
                    <span>סבלנות – לתת זמן לתקשורת</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Communication Challenges Card */}
          <Card className="border-indigo-200 shadow-lg">
            <CardHeader className="bg-indigo-50">
              <CardTitle className="text-2xl text-indigo-900 font-heebo">
                אתגרי תקשורת ופתרונות
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🧠</span>
                    דמנציה ובלבול
                  </h3>
                  <p className="mb-2"><strong>האתגר:</strong> המטופל לא זוכר, חוזר על עצמו, או לא מזהה בני משפחה</p>
                  <p className="text-sm text-muted-foreground">
                    → פתרון: תקשורת פשוטה, מוזיקה מוכרת, תמונות משפחה, שמירה על שגרה קבועה
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🗣️</span>
                    אובדן יכולת דיבור
                  </h3>
                  <p className="mb-2"><strong>האתגר:</strong> שבץ, מחלות נוירולוגיות, או תסמינים שמונעים דיבור</p>
                  <p className="text-sm text-muted-foreground">
                    → פתרון: לוחות תקשורת, טכנולוגיות עזר, שפת סימנים, תקשורת עיניים
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😶</span>
                    שקיעה ושתיקה
                  </h3>
                  <p className="mb-2"><strong>האתגר:</strong> המטופל נסוג לתוך עצמו, לא מגיב, נראה "נעדר"</p>
                  <p className="text-sm text-muted-foreground">
                    → פתרון: נוכחות רגועה, מגע עדין, קריאת סיפורים או שירה רכה, לא לוותר על קשר
                  </p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-indigo-200">
                  <h3 className="font-bold text-indigo-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😖</span>
                    ביטוי כאב ללא מילים
                  </h3>
                  <p className="mb-2"><strong>האתגר:</strong> איך לדעת אם המטופל סובל כשהוא לא יכול לומר?</p>
                  <p className="text-sm text-muted-foreground">
                    → פתרון: מדידת כאב לפי הבעות פנים, תנוחת גוף, קולות, שינויים פתאומיים
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Communication Tools Card */}
          <Card className="border-indigo-200 bg-indigo-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-indigo-900 font-heebo">
                🛠️ כלי תקשורת וטכנולוגיות עזר
              </CardTitle>
            </CardHeader>
            <CardContent className="font-assistant text-lg">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-indigo-800 text-xl">כלים פשוטים:</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">📋</span>
                      <div>
                        <strong>לוחות תקשורת</strong>
                        <p className="text-sm mt-1">תמונות, סמלים, מילים לבחירה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">🎵</span>
                      <div>
                        <strong>מוזיקה</strong>
                        <p className="text-sm mt-1">שירים מוכרים מהעבר</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">📷</span>
                      <div>
                        <strong>תמונות משפחה</strong>
                        <p className="text-sm mt-1">אלבומים, סרטונים</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-bold text-indigo-800 text-xl">טכנולוגיות עזר:</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">💻</span>
                      <div>
                        <strong>אפליקציות תקשורת</strong>
                        <p className="text-sm mt-1">תוכנות מתקדמות לתקשורת</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">🔊</span>
                      <div>
                        <strong>מכשירי הגברה</strong>
                        <p className="text-sm mt-1">לליקויי שמיעה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
                      <span className="text-2xl">👁️</span>
                      <div>
                        <strong>מכשירי מעקב עיניים</strong>
                        <p className="text-sm mt-1">תקשורת דרך העיניים</p>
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