import { Users, ArrowRight, Home, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FamilyDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-blue-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-blue-700 hover:text-blue-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-blue-600 text-white rounded-2xl">
                <Users className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-blue-900 font-heebo">
                👨‍👩‍👧 ממד המשפחה והמטפלים
              </h1>
            </div>
            <p className="text-xl text-blue-700 font-assistant leading-relaxed">
              יחד במסע – תמיכה למשפחה ולמטפלים
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-2xl text-blue-900 font-heebo">
                מטרת ממד המשפחה והמטפלים
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                משפחה ומטפלים הם חלק בלתי נפרד מהמסע הפליאטיבי. הם מלווים את המטופל, מעניקים תמיכה, ונושאים בעומס רגשי, פיזי וכלכלי כבד. הממד המשפחתי בטיפול הפליאטיבי מכיר בחשיבותם ומספק להם כלים, תמיכה וליווי.
              </p>
              <p className="font-semibold text-blue-800">
                הליווי כולל הדרכה מעשית, תמיכה רגשית, קבוצות תמיכה למשפחות, וסיוע בקבלת החלטות קשות.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-blue-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-blue-50">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl font-heebo">תמיכה רגשית למשפחה</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>ליווי פסיכולוגי לבני משפחה המתמודדים עם אובדן</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>קבוצות תמיכה למשפחות ולמטפלים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>הכנה רגשית לקראת הפרידה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>ליווי באבל לאחר הפטירה</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-blue-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-blue-50">
                <div className="flex items-center gap-3">
                  <Home className="h-8 w-8 text-blue-600" />
                  <CardTitle className="text-xl font-heebo">הדרכה והכשרה מעשית</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>הדרכה בטיפול יומיומי במטופל בבית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>הכשרה בשימוש בציוד רפואי ותרופות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>עזרה בניהול תסמינים ותקשורת עם צוות רפואי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>מידע על זכויות וסיוע סוציאלי</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Family Challenges Card */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-2xl text-blue-900 font-heebo">
                אתגרים של משפחות ומטפלים
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😔</span>
                    עומס רגשי
                  </h3>
                  <p className="mb-2">צפייה בסבל של אדם אהוב, תחושת חוסר אונים, פחד מהעתיד</p>
                  <p className="text-sm text-muted-foreground">→ פתרון: ליווי פסיכולוגי, קבוצות תמיכה, זמן להפוגות</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">😰</span>
                    עומס פיזי
                  </h3>
                  <p className="mb-2">טיפול סיעודי 24/7, הרמה, האכלה, החלפת חיתולים</p>
                  <p className="text-sm text-muted-foreground">→ פתרון: שירותי סיעוד, מתנדבים, רספייט (הפוגה)</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💼</span>
                    עומס כלכלי
                  </h3>
                  <p className="mb-2">תרופות, ציוד רפואי, אובדן הכנסה מעבודה</p>
                  <p className="text-sm text-muted-foreground">→ פתרון: סיוע סוציאלי, זכויות ביטוח לאומי, עמותות</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-blue-200">
                  <h3 className="font-bold text-blue-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🤝</span>
                    קונפליקטים משפחתיים
                  </h3>
                  <p className="mb-2">חילוקי דעות על טיפול, חלוקת עומסים, רגשות אשמה</p>
                  <p className="text-sm text-muted-foreground">→ פתרון: גישור משפחתי, שיחות משפחתיות מתואמות</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support Services Card */}
          <Card className="border-blue-200 bg-blue-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-blue-900 font-heebo">
                ✨ שירותי תמיכה למשפחות
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 font-assistant text-lg">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">📞</span>
                  <div>
                    <strong className="text-blue-800">קו חם 24/7</strong>
                    <p className="text-sm mt-1">ייעוץ ותמיכה בכל שעה</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">👥</span>
                  <div>
                    <strong className="text-blue-800">קבוצות תמיכה</strong>
                    <p className="text-sm mt-1">מפגשים שבועיים למשפחות</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">🏠</span>
                  <div>
                    <strong className="text-blue-800">רספייט (הפוגה)</strong>
                    <p className="text-sm mt-1">אשפוז זמני או מתנדב לסירוגין</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">💼</span>
                  <div>
                    <strong className="text-blue-800">ליווי משפטי וכלכלי</strong>
                    <p className="text-sm mt-1">זכויות, תמיכות, סיוע פיננסי</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-assistant text-lg px-8">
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