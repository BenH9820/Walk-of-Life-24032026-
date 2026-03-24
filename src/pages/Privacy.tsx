import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import privacyLogo from '@/assets/privacy-logo.png';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <img 
                src={privacyLogo} 
                alt="הצהרת פרטיות" 
                className="h-20 w-auto object-contain"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              🛡️ הצהרת פרטיות
            </h1>
            <p className="text-xl text-muted-foreground">
              עמותת משעול החיים (ע"ר 580767721)
            </p>
          </div>

          <Card className="card-elevated">
            <CardContent className="prose prose-lg max-w-none p-8" dir="rtl">
              <div className="space-y-6 text-foreground">
                <p className="text-lg leading-relaxed">
                  עמותת משעול החיים מכבדת את פרטיות המשתמשים באתר זה ופועלת בהתאם לחוקי מדינת ישראל ולהנחיות הגנת הפרטיות המקובלות בעולם.
                  הצהרה זו נועדה להסביר כיצד אנו אוספים, משתמשים ושומרים את המידע האישי הנמסר לנו על־ידי מבקרים, תורמים ומתנדבים.
                </p>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">1.</span>
                    איסוף מידע
                  </h2>
                  <p className="leading-relaxed">
                    בעת שימוש באתר, אנו עשויים לאסוף מידע אישי כגון: שם, טלפון, כתובת דוא"ל, פרטי תרומה (בסליקה מאובטחת), אזור מגורים ותחומי עניין.
                    איסוף המידע נעשה רק לצורך מתן השירות, יצירת קשר עם הפונה, או עיבוד תרומה.
                  </p>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">2.</span>
                    שימוש במידע
                  </h2>
                  <p className="leading-relaxed mb-4">
                    המידע משמש לצרכים הבאים:
                  </p>
                  <ul className="list-disc list-inside space-y-2 mr-6">
                    <li className="leading-relaxed">ניהול תרומות ומתנדבים</li>
                    <li className="leading-relaxed">שליחת עדכונים וניוזלטרים (רק אם ניתנה הסכמה)</li>
                    <li className="leading-relaxed">שיפור השירות והנגשת המידע לציבור</li>
                    <li className="leading-relaxed">עמידה בדרישות רגולציה ודיווח לרשויות לפי החוק</li>
                  </ul>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">3.</span>
                    שמירת מידע ואבטחה
                  </h2>
                  <ul className="list-disc list-inside space-y-2">
                    <li className="leading-relaxed">כל המידע נשמר במערכות מאובטחות ומוצפנות</li>
                    <li className="leading-relaxed">הגישה למידע מוגבלת לעובדי ומתנדבי העמותה המוסמכים בלבד</li>
                    <li className="leading-relaxed">אנו משתמשים באמצעי הגנה טכנולוגיים וארגוניים למניעת גישה לא מורשית</li>
                  </ul>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">4.</span>
                    מסירת מידע לצדדים שלישיים
                  </h2>
                  <p className="leading-relaxed mb-4">
                    עמותת משעול החיים אינה מעבירה מידע אישי לצדדים שלישיים, למעט:
                  </p>
                  <ul className="list-disc list-inside space-y-2 mr-6">
                    <li className="leading-relaxed">חברות סליקה מאובטחות לצורך עיבוד תרומה</li>
                    <li className="leading-relaxed">רשויות מוסמכות לפי דרישות החוק</li>
                  </ul>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">5.</span>
                    זכויות המשתמש
                  </h2>
                  <p className="leading-relaxed mb-4">
                    כל אדם רשאי לעיין במידע שנשמר עליו, לבקש את תיקונו או מחיקתו.
                    בקשה ניתן לשלוח לכתובת:{' '}
                    <a href="mailto:office@wol.org.il" className="text-primary underline hover:text-primary/80 font-semibold">
                      office@wol.org.il
                    </a>
                  </p>
                  <p className="leading-relaxed">
                    אנו מתחייבים לטפל בכל פנייה תוך זמן סביר ובהתאם לחוק.
                  </p>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">6.</span>
                    עוגיות (Cookies)
                  </h2>
                  <p className="leading-relaxed">
                    האתר עושה שימוש בקובצי Cookie לצורך ניתוח סטטיסטי ושיפור חוויית המשתמש. ניתן לחסום או למחוק עוגיות בהגדרות הדפדפן.
                  </p>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                    <span className="text-3xl">7.</span>
                    עדכונים בהצהרה
                  </h2>
                  <p className="leading-relaxed">
                    העמותה שומרת לעצמה את הזכות לעדכן הצהרה זו מעת לעת. תאריך העדכון האחרון יופיע בראש העמוד.
                  </p>
                </div>

                <div className="text-center mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    📅 עודכן לאחרונה: ינואר 2025
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    © כל הזכויות שמורות לעמותת משעול החיים
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}