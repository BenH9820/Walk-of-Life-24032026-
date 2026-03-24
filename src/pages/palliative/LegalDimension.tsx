import { Scale, ArrowRight, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LegalDimension() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-purple-100 py-20">
        <div className="container">
          <Link to="/palliative-care" className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-900 mb-6 transition-colors">
            <ArrowRight className="h-4 w-4 rotate-180" />
            חזרה למרכז הטיפול הפליאטיבי
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-purple-600 text-white rounded-2xl">
                <Scale className="h-12 w-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-purple-900 font-heebo">
                ⚖️ הממד המשפטי והזכויות
              </h1>
            </div>
            <p className="text-xl text-purple-700 font-assistant leading-relaxed">
              חוק לצד האדם – זכויות, מסמכים ומשפט
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction Card */}
          <Card className="border-purple-200 shadow-lg">
            <CardHeader className="bg-purple-50">
              <CardTitle className="text-2xl text-purple-900 font-heebo">
                מטרת הממד המשפטי
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-lg leading-relaxed">
              <p>
                הממד המשפטי והזכויות בטיפול הפליאטיבי עוסק בהגנה על זכויות המטופל, בהכנת מסמכים משפטיים חשובים, ובסיוע בניווט במערכת הבירוקרטית. המטרה היא להבטיח שהמטופל ישמור על כבודו, על זכותו לקבלת החלטות, ועל זכויותיו החוקיות.
              </p>
              <p className="font-semibold text-purple-800">
                הליווי כולל סיוע בעריכת צוואות, יפויי כוח, הנחיות מקדימות, וזכויות ביטוח לאומי.
              </p>
            </CardContent>
          </Card>

          {/* Main Documents Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-purple-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-purple-50">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <CardTitle className="text-xl font-heebo">מסמכים משפטיים חיוניים</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">📄 צוואה</h4>
                    <p className="text-sm">חלוקת רכוש, ירושה, אחריות על ילדים קטינים</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">📋 יפוי כוח מתמשך</h4>
                    <p className="text-sm">מינוי נציג לקבלת החלטות במקרה של חוסר יכולת</p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-bold text-purple-800 mb-1">🏥 יפוי כוח רפואי</h4>
                    <p className="text-sm">הנחיות לגבי טיפול רפואי והחלטות רפואיות</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 hover:shadow-xl transition-shadow">
              <CardHeader className="bg-purple-50">
                <div className="flex items-center gap-3">
                  <Shield className="h-8 w-8 text-purple-600" />
                  <CardTitle className="text-xl font-heebo">זכויות חוקיות</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-6 font-assistant space-y-3">
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>זכות לקבל טיפול רפואי הולם</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>זכות לקבל החלטות על הטיפול</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>זכות לסרב לטיפול</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>זכות לפרטיות ולסודיות רפואית</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>זכויות ביטוח לאומי ותמיכות</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Legal Topics Card */}
          <Card className="border-purple-200 shadow-lg">
            <CardHeader className="bg-purple-50">
              <CardTitle className="text-2xl text-purple-900 font-heebo">
                נושאים משפטיים מרכזיים
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant">
              <div className="space-y-6">
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">📜</span>
                    חוק החולה הנוטה למות (2005)
                  </h3>
                  <p className="mb-2">חוק המסדיר את זכויות המטופל בסוף החיים, כולל הנחיות מקדימות וזכות לסרב לטיפול</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>הגדרת "חולה נוטה למות"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>הנחיות מקדימות לטיפול רפואי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>זכות לסרב לטיפול מאריך חיים</span>
                    </li>
                  </ul>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">💰</span>
                    זכויות כלכליות וביטוח לאומי
                  </h3>
                  <p className="mb-2">תמיכות כספיות, גמלאות ותנאים מיוחדים למטופלים במחלות קשות</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>גמלת סיעוד</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>גמלת נכות</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>דמי אבטלה במקרה של הורה מטפל</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>סל תרופות וסבסוד ציוד רפואי</span>
                    </li>
                  </ul>
                </div>
                
                <div className="p-5 bg-white rounded-lg border border-purple-200">
                  <h3 className="font-bold text-purple-800 text-lg mb-2 flex items-center gap-2">
                    <span className="text-2xl">🏛️</span>
                    אפוטרופסות וייצוג משפטי
                  </h3>
                  <p className="mb-2">מינוי אפוטרופוס או בא כוח במקרים של חוסר כושר</p>
                  <ul className="text-sm space-y-1 mr-4 mt-2">
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>אפוטרופוס כללי / מוגבל</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>יפוי כוח רפואי / רכושי / כללי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>•</span>
                      <span>הליך מינוי אפוטרופוס בבית משפט</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Note Card */}
          <Card className="border-purple-200 bg-purple-50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-900 font-heebo">
                ⚠️ חשוב לדעת
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 font-assistant text-lg">
              <p className="font-semibold">
                הכנת מסמכים משפטיים היא תהליך אישי ומורכב. מומלץ להיעזר ב:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <strong className="text-purple-800">עורך דין מתמחה</strong>
                    <p className="text-sm mt-1">בדיני משפחה, ירושה וזכויות מטופלים</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-white rounded-lg">
                  <span className="text-2xl">👔</span>
                  <div>
                    <strong className="text-purple-800">עובד/ת סוציאלי/ת</strong>
                    <p className="text-sm mt-1">ליווי בתהליכים מול ביטוח לאומי ומשרדי ממשלה</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-200 mt-4">
                <p className="text-base">
                  💡 <strong>טיפ:</strong> מומלץ לטפל במסמכים המשפטיים בשלב מוקדם ככל האפשר, כאשר המטופל עדיין מסוגל לקבל החלטות באופן עצמאי ובהיר.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center pt-8">
            <Link to="/palliative-care">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white font-assistant text-lg px-8">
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