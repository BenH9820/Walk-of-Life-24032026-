import { Sparkles, ArrowRight, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SpiritualDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gold-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gold-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-gold-700 hover:text-gold-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gold-600 text-white rounded-2xl">
                <Sparkles className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gold-900 font-heebo">
                🕊️ הממד הרוחני
              </h1>
            </div>
            <p className="text-xl text-gold-700 font-assistant leading-relaxed">
              משמעות ושלווה פנימית – חיפוש אחר תכלית ומשמעות
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-gold-200 shadow-lg">
            <CardHeader className="bg-gold-50">
              <CardTitle className="text-2xl text-gold-900 font-heebo">
                מטרת הממד הרוחני
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד הרוחני בטיפול הפליאטיבי עוסק בחיפוש אחר משמעות, תכלית ושלווה פנימית. זהו המימד שעוזר למטופל להתמודד עם שאלות קיומיות עמוקות: "למה זה קורה לי?", "מה המשמעות של חיי?", "מה יקרה אחרי?".
              </p>
              <p className="font-semibold text-gold-800">
                הליווי הרוחני אינו מוגבל לדת מסוימת – הוא כולל ליווי דתי, פילוסופי, אקזיסטנציאלי או אישי, בהתאם לאמונות ולערכים של כל אדם.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-gold-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gold-50">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-8 w-8 text-gold-600" />
                  <CardTitle className="text-xl font-heebo">שאלות רוחניות מרכזיות</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-3 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>"מה המשמעות של חיי? האם עשיתי מספיק?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>"האם יש חיים אחרי המוות?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>"איך אני יכול/ה למצוא שלום עם עצמי?"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1 text-xl">❓</span>
                    <span>"מה אני רוצה להשאיר אחרי?"</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-gold-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gold-50">
                <div className="flex items-center gap-3">
                  <Star className="h-8 w-8 text-gold-600" />
                  <CardTitle className="text-xl font-heebo">דרכי ליווי רוחני</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>שיחות עם רב, כומר, אימאם או יועץ רוחני</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>תפילה, מדיטציה, קריאת טקסטים קדושים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>כתיבת מכתבים, צוואה רגשית, הקלטת מסרים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold-600 mt-1">•</span>
                    <span>טקסי סליחה, פיוס, וביטוי תודה</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Spiritual Dimensions Card */}
          <Card className="border-gold-200 shadow-lg">
            <CardHeader className="bg-gold-50">
              <CardTitle className="text-2xl text-gold-900 font-heebo">
                מימדים רוחניים בטיפול פליאטיבי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🙏</span>
                    חיפוש משמעות
                  </h3>
                  <p>עזרה למטופל למצוא משמעות בסבלו ובחייו, גם ברגעים הקשים ביותר. זה יכול להיות דרך אמונה דתית, ערכים אישיים, או תרומה לאחרים.</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🕊️</span>
                    חיפוש שלווה ושלום פנימי
                  </h3>
                  <p>ליווי המטופל בתהליך של קבלה, סליחה (לעצמו ולאחרים), ומציאת שלווה פנימית לקראת סוף החיים.</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💫</span>
                    קשר עם אמונה ומסורת
                  </h3>
                  <p>חיזוק הקשר עם האמונה הדתית, ביצוע טקסים משמעותיים, ושמירה על מסורות חשובות למטופל.</p>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-gold-200">
                  <h3 className="font-bold text-gold-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📖</span>
                    מורשת והנצחה
                  </h3>
                  <p>יצירת מורשת רוחנית – סיפורי חיים, מכתבים למשפחה, הקלטות, צוואה רגשית, או פרויקט משמעותי שישאיר חותם.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Principles Card */}
          <Card className="border-gold-200 bg-gold-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-gold-900 font-heebo">
                ✨ עקרונות הליווי הרוחני
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 font-assistant text-lg">
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🌟</span>
                <div>
                  <strong className="text-gold-800">כבוד לאמונת המטופל:</strong>
                  <p className="mt-1">הליווי הרוחני נעשה בהתאם לאמונות, לערכים ולמסורות של המטופל עצמו – לא על פי האמונות של המלווה.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🤲</span>
                <div>
                  <strong className="text-gold-800">אי-שיפוטיות:</strong>
                  <p className="mt-1">כל אדם זכאי למצוא את דרכו הרוחנית שלו, ללא שיפוט או כפייה.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg">
                <span className="text-3xl">🕯️</span>
                <div>
                  <strong className="text-gold-800">מתן מקום לשאלות:</strong>
                  <p className="mt-1">לאפשר למטופל לשאול שאלות קשות, לבטא ספקות, ולחפש תשובות בדרכו שלו.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-gold-600 hover:bg-gold-700 text-white font-assistant text-lg px-8">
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