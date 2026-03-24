import { Stethoscope, ArrowRight, Heart, Pill, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MedicalDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sage-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-sage-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-sage-700 hover:text-sage-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-sage-600 text-white rounded-2xl">
                <Stethoscope className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-sage-900 font-heebo">
                🩺 הממד הרפואי
              </h1>
            </div>
            <p className="text-xl text-sage-700 font-assistant leading-relaxed">
              גוף ונוחות – הקלה על כאב ותסמינים פיזיים
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-sage-200 shadow-lg">
            <CardHeader className="bg-sage-50">
              <CardTitle className="text-2xl text-sage-900 font-heebo">
                מטרת הממד הרפואי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד הרפואי בטיפול הפליאטיבי עוסק בהקלה על תסמינים פיזיים ובשיפור איכות החיים הפיזית של המטופל. המטרה היא לא לרפא את המחלה, אלא להקל על הסבל הגופני ולאפשר למטופל לחוות נוחות ככל האפשר.
              </p>
              <p className="font-semibold text-sage-800">
                הטיפול מתמקד בניהול כאב, הקלה על קוצר נשימה, בחילות, עייפות ותסמינים נוספים שמשפיעים על תפקוד יומיומי.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-sage-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-sage-50">
                <div className="flex items-center gap-3">
                  <Pill className="h-8 w-8 text-sage-600" />
                  <CardTitle className="text-xl font-heebo">ניהול כאב</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <p className="font-semibold text-sage-800">כאב הוא אחד התסמינים המרכזיים שיש לטפל בו:</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>שימוש בתרופות משככות כאב (אופיאטים, משככי כאב לא-סטרואידים)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>טיפולים משלימים כמו פיזיותרפיה, עיסוי רפואי, דיקור סיני</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1">•</span>
                    <span>התאמה אישית של מינון וסוגי תרופות לפי צרכי המטופל</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-sage-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-sage-50">
                <div className="flex items-center gap-3">
                  <Activity className="h-8 w-8 text-sage-600" />
                  <CardTitle className="text-xl font-heebo">ניהול תסמינים נוספים</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>קוצר נשימה:</strong> טיפול בחמצן, תרופות מרחיבות סימפונות, טכניקות נשימה
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>בחילות והקאות:</strong> תרופות נגד בחילות, התאמת תזונה
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>עייפות:</strong> ניהול אנרגיה, שיפור דפוסי שינה
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sage-600 mt-1 font-bold">•</span>
                    <div>
                      <strong>פצעי לחץ:</strong> טיפול וניהול פצעים, מניעת סיבוכים
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Key Principles Card */}
          <Card className="border-sage-200 bg-sage-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-sage-900 font-heebo flex items-center gap-3">
                <Heart className="h-8 w-8 text-sage-600" />
                עקרונות מרכזיים בטיפול הרפואי הפליאטיבי
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ גישה הוליסטית</h3>
                  <p>הטיפול אינו מתמקד רק בגוף, אלא גם ברגש, בנפש ובמשפחה</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ מניעת סבל</h3>
                  <p>המטרה היא למנוע כאב ותסמינים לפני שהם מופיעים או מחמירים</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ התאמה אישית</h3>
                  <p>כל מטופל מקבל טיפול מותאם לצרכיו הייחודיים</p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-bold text-sage-800 text-xl">✓ עבודת צוות</h3>
                  <p>שיתוף פעולה בין רופאים, אחיות, פיזיותרפיסטים ומטפלים נוספים</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-sage-600 hover:bg-sage-700 text-white font-assistant text-lg px-8">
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