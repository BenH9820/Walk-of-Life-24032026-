import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import accessibilityLogo from '@/assets/accessibility-logo.png';

export default function Accessibility() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <img 
                src={accessibilityLogo} 
                alt="הצהרת נגישות" 
                className="h-20 w-auto object-contain"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              הצהרת נגישות
            </h1>
            <p className="text-xl text-muted-foreground">
              עמותת משעול החיים
            </p>
          </div>

          <Card className="card-elevated">
            <CardContent className="prose prose-lg max-w-none p-8" dir="rtl">
              <div className="space-y-6 text-foreground">
                <p className="text-lg leading-relaxed">
                  עמותת משעול החיים ע.ר. 580767721 הינה עמותה ללא מטרות רווח למתן שירותים ותמיכה לחולים בגירים הנוטים למות ולבני משפחתם.
                </p>

                <p className="leading-relaxed">
                  בהצהרה זו מטרתנו לייעל את השימוש ולשפר את השירות שלנו בכל הנוגע לנגישות ושוויון זכויות לאנשים בעלי מוגבלויות.
                </p>

                <p className="leading-relaxed">
                  התאמת הנגישות שלנו בוצעה בהתאם לתקנה 35 בתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות) התשע"ג 2013 לרמה AA בכפוף לשינויים והתאמות שבוצעו במסמך התקן הישראלי.
                </p>

                <p className="leading-relaxed">
                  התאמת הנגישות נבדקה בדפדפנים כרום, פיירפוקס, ספארי, מוזילה ואדג'.
                </p>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">אמצעי נגישות הקיימים באתר</h2>
                  <ul className="list-disc list-inside space-y-2 leading-relaxed">
                    <li>תמיכה בכל הדפדפנים התקניים המקובלים (כמו Chrome, Explorer, FireFox, Opera, Mozila)</li>
                    <li>תכני האתר נכתבו בשפה ברורה ונעשה שימוש בפונטים קריאים</li>
                    <li>מבניות האתר בנויה מכותרות, פסקאות ורשימות</li>
                    <li>התמצאות באתר היא פשוטה ונוחה וכוללת תפריטים זמינים וברורים</li>
                    <li>הקישורים באתר ברורים ומסבירים להיכן מועברים לאחר לחיצה עליהם</li>
                    <li>קישורים בתחילת הדף המאפשרים דילוג לתוכן</li>
                    <li>תיאור טקסטואלי לתמונות ואייקונים עבור טכנולוגיות מסייעות</li>
                    <li>התאמת האתר לסביבות עבודה ברזולוציות שונות (רספונסיביות)</li>
                    <li>כפתורי עצירה והפעלה של גלריות סרטונים</li>
                    <li>הוטמעו חוקי ARIA העוזרים לפרש את תוכן האתר בצורה מדויקת וטובה יותר</li>
                    <li>הנגשת תפריטים, טפסים ושדות, היררכיית כותרות, רכיבי טאבים, חלונות קופצים ועוד</li>
                  </ul>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">שינוי תצוגה באתר</h2>
                  <ul className="list-disc list-inside space-y-2 leading-relaxed">
                    <li>ניתן להגדיל או להקטין את תצוגת האתר באמצעות לחיצה על אחד מכפתורי ה-"CTRL" ביחד עם גלגלת העכבר או ביחד עם הסימן "+" עבור הגדלה או ביחד עם הסימן "-" עבור הקטנת התצוגה. כל לחיצה תקטין או תגדיל את המסך בעשרה אחוזים (10%)</li>
                    <li>שינוי גודל הגופן ייעשה באמצעות שימוש בתפריט הנגישות המצוי באתר</li>
                    <li>גולשים אשר אין ברשותן עכבר או שאינם יכולים לעשות שימוש בעכבר יכולים להפעיל את התכונות המצויות באתר על ידי לחיצה על המקש "TAB". כל לחיצה תעביר את הסמן אל האפשרות הבאה באתר לחיצה על מקש ה-"Enter" תפעיל את הקישור עליו נמצא הסמן</li>
                    <li>האתר אינו כולל הבהובים, ריצודים ותכנים בתנועה. במקומות אשר נמצאים תכנים כאלה, ניתן לעצור אותם בעמידה עליהם ולחיצה על העכבר או מעבר אליהם על ידי מקש ה-"TAB" ולחיצה על מקש ה-"Enter"</li>
                  </ul>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">התאמת אתר למוגבלי ראייה ושמיעה</h2>
                  <ul className="list-disc list-inside space-y-2 leading-relaxed">
                    <li>מגדילי ראות (רזולוציה) בסיסיים</li>
                    <li>תוכנות זיהוי קולי</li>
                    <li>חבילות זיהוי קולי של מערכות ההפעלה</li>
                  </ul>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">סייגים לנגישות</h2>
                  <p className="leading-relaxed">
                    הנהלת האתר עושה ככל שניתן על מנת לוודא כי כלל הדפים המוצגים יהיו מונגשים. יחד עם זאת, יתכן וישנם דפים שטרם הונגשו, או שטרם נמצא פתרון טכנולוגי מתאים לצורך הנגשתם. בנוסף, ייתכן ובמודעות חיצוניות, אשר הוכנסו על ידי בעלי עסקים המפרסמים באתר, ההנגשה לא תהיה שלמה או מספקת.
                  </p>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg my-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">נתקלתם בבעיה? אנחנו כאן כדי לסייע!</h2>
                  <p className="leading-relaxed">
                    לפניות ומידע בנושא נגישות ניתן ליצור איתנו קשר ב
                    <Link to="/contact" className="text-primary underline hover:text-primary/80 font-semibold mx-1">
                      קישור צור קשר
                    </Link>
                    שמופיע בראש כל עמוד באתר www.wol.org.il
                  </p>
                  <p className="leading-relaxed mt-4">
                    לקבלת שירותים למיניהם ניתן ליצור קשר באמצעות הטלפון, וואטסאפ, אי-מייל, דואר וכן באמצעות פנייה מקוונת באתר.
                  </p>
                </div>

                <div className="text-center mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    עודכן לאחרונה: 21.10.2025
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