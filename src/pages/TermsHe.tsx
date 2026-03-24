import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function TermsHe() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/10">
      <Header />
      
      <main className="flex-1 container py-12" dir="rtl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-primary hover:underline mb-6 font-['Heebo',sans-serif]"
        >
          <ArrowRight className="h-4 w-4" />
          חזרה לעמוד הראשי
        </Link>

        <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-sm p-8 font-['Heebo',sans-serif]">
          <h1 className="text-3xl font-bold text-primary mb-6">תנאי שימוש</h1>
          
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">1. כללי</h2>
              <p>
                ברוכים הבאים לאתר עמותת משעול החיים (ע"ר 580-767-721). השימוש באתר זה כפוף לתנאי השימוש המפורטים להלן. 
                המשך השימוש באתר מהווה הסכמה מצדך לתנאים אלו.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">2. שימוש באתר</h2>
              <p>
                אתר זה מספק מידע על שירותי העמותה ומאפשר להגיש בקשות למימוש משאלות ולהתנדבות. 
                השימוש באתר מיועד למטרות חוקיות בלבד ואינך רשאי להשתמש בו בצורה העלולה לפגוע באתר או במשתמשים אחרים.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">3. פרטיות ואבטחת מידע</h2>
              <p>
                העמותה מחויבת לשמירה על פרטיות המשתמשים. מידע אישי שנמסר דרך האתר ישמש אך ורק למטרות העמותה 
                ולא יועבר לצדדים שלישיים ללא הסכמתך, למעט במקרים שהדבר נדרש על-פי חוק.
              </p>
              <p className="mt-2">
                למידע נוסף, ראה את{' '}
                <Link to="/privacy" className="text-primary hover:underline font-medium">
                  מדיניות הפרטיות
                </Link>
                {' '}שלנו.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">4. קניין רוחני</h2>
              <p>
                כל התכנים באתר, לרבות טקסטים, תמונות, עיצוב גרפי ולוגו, הם קניינה של עמותת משעול החיים 
                ומוגנים על-פי דיני זכויות יוצרים. אין להעתיק, לשכפל או להפיץ תכנים אלו ללא אישור בכתב מהעמותה.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">5. הגשת בקשות ומשאלות</h2>
              <p>
                הגשת בקשה דרך האתר אינה מהווה התחייבות לאישור או למימוש המשאלה. 
                העמותה שומרת לעצמה את הזכות לאשר או לדחות בקשות על-פי שיקול דעתה ובהתאם למדיניותה ולמשאביה הזמינים.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">6. תרומות</h2>
              <p>
                תרומות לעמותה הן וולונטריות ולא ניתנות להחזר. העמותה תשתמש בתרומות למימוש מטרותיה 
                ולקידום פעילותה, בהתאם לשיקול דעתה.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">7. הגבלת אחריות</h2>
              <p>
                העמותה אינה אחראית לכל נזק ישיר או עקיף שעלול להיגרם כתוצאה מהשימוש באתר, 
                לרבות נזקים הנובעים מתקלות טכניות, אובדן מידע או כל גורם אחר.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">8. שינויים בתנאי השימוש</h2>
              <p>
                העמותה רשאית לעדכן את תנאי השימוש מעת לעת. המשך השימוש באתר לאחר עדכון התנאים 
                מהווה הסכמה לתנאים המעודכנים.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-primary mb-3">9. יצירת קשר</h2>
              <p>
                לשאלות או הבהרות בנוגע לתנאי השימוש, ניתן לפנות אלינו:
              </p>
              <ul className="list-disc mr-6 mt-2 space-y-1">
                <li>
                  דוא"ל:{' '}
                  <a href="mailto:office@wol.org.il" className="text-primary hover:underline">
                    office@wol.org.il
                  </a>
                </li>
                <li>טלפון: 051-558-5368</li>
                <li>אתר: https://wol.org.il</li>
              </ul>
            </section>

            <section className="pt-4 border-t border-border">
              <p className="text-sm text-foreground/70">
                עדכון אחרון: נובמבר 2025
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
