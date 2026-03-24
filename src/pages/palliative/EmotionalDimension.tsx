import { Heart, ArrowRight, MessageCircle, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function EmotionalDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-lavender-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-lavender-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-lavender-700 hover:text-lavender-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-lavender-600 text-white rounded-2xl">
                <Heart className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-lavender-900 font-heebo">
                💬 הממד הרגשי
              </h1>
            </div>
            <p className="text-xl text-lavender-700 font-assistant leading-relaxed">
              לב והקשבה – תמיכה רגשית ונפשית
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-lavender-200 shadow-lg">
            <CardHeader className="bg-lavender-50">
              <CardTitle className="text-2xl text-lavender-900 font-heebo">
                מטרת הממד הרגשי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד הרגשי בטיפול הפליאטיבי עוסק בתמיכה נפשית ורגשית למטופל ולמשפחתו. מחלה קשה מעוררת רגשות עזים כמו פחד, כעס, עצב, אשמה ותקווה. הליווי הרגשי מאפשר למטופל לבטא את רגשותיו, להתמודד עם הקושי ולמצוא נחמה ומשמעות.
              </p>
              <p className="font-semibold text-lavender-800">
                הטיפול כולל ליווי פסיכולוגי, קבוצות תמיכה, טיפול במשבר, והקשבה אמפתית שמאפשרת למטופל לחוש שהוא לא לבד.
              </p>
            </CardContent>
          </Card>

          {/* Main Topics Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-lavender-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-lavender-50">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-8 w-8 text-lavender-600" />
                  <CardTitle className="text-xl font-heebo">ליווי פסיכולוגי אישי</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>שיחות פרטניות עם פסיכולוג/ת מוסמך/ת</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>עבודה על פחדים, חרדות והתמודדות עם אובדן</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>חיזוק המשאבים הפנימיים והחוסן הנפשי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>תמיכה בקבלת החלטות רגשיות קשות</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-lavender-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-lavender-50">
                <div className="flex items-center gap-3">
                  <Users className="h-8 w-8 text-lavender-600" />
                  <CardTitle className="text-xl font-heebo">קבוצות תמיכה</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>מפגשי תמיכה קבוצתיים למטופלים ובני משפחה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>שיתוף חוויות והתמודדויות במרחב בטוח</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>למידה מניסיון של אחרים שעברו מסלול דומה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-lavender-600 mt-1">•</span>
                    <span>יצירת קהילה של תמיכה הדדית</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Emotional Challenges Card */}
          <Card className="border-lavender-200 shadow-lg">
            <CardHeader className="bg-lavender-50">
              <CardTitle className="text-2xl text-lavender-900 font-heebo">
                אתגרים רגשיים נפוצים בטיפול פליאטיבי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😰 פחד וחרדה</h3>
                  <p>פחד מהעתיד, מכאב, מהמוות, ומהבדידות</p>
                  <p className="text-sm text-muted-foreground">→ טיפול: שיחות פתוחות, טכניקות הרגעה, תרופות במידת הצורך</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😢 עצב ודיכאון</h3>
                  <p>תחושת אובדן, יאוש וחוסר משמעות</p>
                  <p className="text-sm text-muted-foreground">→ טיפול: ליווי פסיכולוגי, תרופות נוגדות דיכאון, מציאת משמעות</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">😤 כעס ותסכול</h3>
                  <p>כעס על המצב, על הגורל, על חוסר הצדק</p>
                  <p className="text-sm text-muted-foreground">→ טיפול: הקשבה ללא שיפוטיות, אימות רגשות, ערוצי ביטוי</p>
                </div>
                
                <div className="space-y-3 p-4 bg-white rounded-lg border border-lavender-200">
                  <h3 className="font-bold text-lavender-800 text-lg">🫂 בדידות</h3>
                  <p>תחושת ניתוק, אי-הבנה, היעדר קשר</p>
                  <p className="text-sm text-muted-foreground">→ טיפול: חיבור למשפחה, קבוצות תמיכה, מתנדבים</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Principles Card */}
          <Card className="border-lavender-200 bg-lavender-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-lavender-900 font-heebo">
                ✨ עקרונות הליווי הרגשי
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💜</span>
                  <div>
                    <strong>הקשבה אמפתית:</strong> לתת מקום לרגשות בלי לשפוט או לייעץ
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🤝</span>
                  <div>
                    <strong>נוכחות אמיתית:</strong> להיות שם עם המטופל, גם ברגעים הקשים
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌈</span>
                  <div>
                    <strong>תקווה מציאותית:</strong> לאזן בין קבלת המציאות לבין שמירה על תקווה
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <strong>מיקוד בהווה:</strong> לעזור למצוא משמעות ברגע הנוכחי
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-lavender-600 hover:bg-lavender-700 text-white font-assistant text-lg px-8">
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