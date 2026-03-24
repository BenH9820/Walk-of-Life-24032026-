import { FileText, Phone, Mail, Globe, ArrowRight, Home, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function PatientRightsHandbook() {
  const { language, dir } = useLanguage();
  const isHebrew = language === 'he';

  const t = {
    backToPatientInfo: isHebrew ? 'חזרה למידע למטופל' : 'Back to Patient Info',
    home: isHebrew ? 'דף הבית' : 'Home',
    mainTitle: isHebrew ? 'אוגדן מקיף למיצוי זכויות המטופל בישראל' : 'Comprehensive Guide to Patient Rights in Israel',
    subtitle: isHebrew 
      ? 'עמותת משעול החיים - העמותה לתמיכה באיכות חייהם וקידום זכויותיהם של מטופלים בגירים הנוטים למות ובני משפחתם ללא הבדל דת, מגזר או מגדר'
      : 'Walk of Life Foundation - Supporting the quality of life and promoting the rights of adult patients approaching end of life and their families, regardless of religion, sector or gender',
    regNumber: isHebrew ? 'ע.ר. 58-0767721' : 'Reg. No. 58-0767721',
    needVolunteers: isHebrew ? 'אנו זקוקים למתנדבים ולתרומות בכל הארץ!' : 'We need volunteers and donations across the country!',
    donateClick: isHebrew ? '🎁 לתרומה לחץ כאן' : '🎁 Donate Here',
    volunteerClick: isHebrew ? '🤝 להתנדבות לחץ כאן' : '🤝 Volunteer Here',
    courtesyYossi: isHebrew 
      ? 'באדיבות ובשיתוף פעולה של חברת יוסי אמבולנס - תאגיד האמבולנסים הגדול בישראל *2356'
      : 'In courtesy and cooperation with Yossi Ambulance - The largest ambulance corporation in Israel *2356',
    lawyerInfo: isHebrew 
      ? 'ועו"ד רונן אבניאל - משרד עורכי הדין למיצוי זכויות'
      : 'And Adv. Ronen Avniel - Rights Advocacy Law Office',
    officeLocations: isHebrew
      ? 'מרכז: 03-731-2586 | חיפה: 04-666-9600 | ראש פינה: 04-677-7444 | רחובות: 08-945-8353 | באר שבע: 08-645-2074 | ירושלים: 02-623-3061'
      : 'Central: 03-731-2586 | Haifa: 04-666-9600 | Rosh Pina: 04-677-7444 | Rehovot: 08-945-8353 | Beer Sheva: 08-645-2074 | Jerusalem: 02-623-3061',
    introTitle: isHebrew ? 'הקדמה מאת יו"ר העמותה' : 'Introduction from the Chairman',
    introGreeting: isHebrew ? 'שלום רב,' : 'Dear Friends,',
    introPara1: isHebrew 
      ? 'ברגעים מאתגרים של התמודדות עם מחלה קשה, אנו בעמותת "משעול החיים" מבקשים להושיט לכם יד תומכת ומלווה. אנו מבינים כי אתם עומדים בפני תקופה מורכבת, רגשית ומעשית כאחד, שמעלה שאלות רבות ודורשת התמצאות במערכות שונות.'
      : 'During challenging moments of coping with a serious illness, we at the "Walk of Life" Foundation wish to extend a supportive and guiding hand. We understand that you are facing a complex period, both emotionally and practically, that raises many questions and requires navigating various systems.',
    introPara2: isHebrew
      ? 'מדריך זה נוצר עבורכם, כדי להנגיש את המידע החיוני על זכויותיכם ועל מגוון השירותים והסיוע העומדים לרשותכם. בעזרת המידע המרוכז כאן, נקווה להקל על ההתמודדות היומיומית ולאפשר לכם להתמקד בדברים החשובים באמת - הטיפול, התמיכה והליווי של יקירכם והדאגה לרווחתכם.'
      : 'This guide was created for you to provide access to vital information about your rights and the wide range of services and assistance available to you. With the information gathered here, we hope to ease your daily challenges and allow you to focus on what truly matters - caring for, supporting, and accompanying your loved ones while also looking after your own well-being.',
    introNote: isHebrew
      ? 'לפרטי קשר בשפה הרוסית, צרפתית, אנגלית, אמהרית ואידיש בדפי האוגדן האחרונים (דפים 20-25)'
      : 'For contact details in Russian, French, English, Amharic and Yiddish, see the last pages of the handbook (pages 20-25)',
    introPara3: isHebrew
      ? 'אנו מזמינים אתכם לעיין במדריך, לשמור אותו בהישג יד ולהשתמש בו ככלי עזר בכל שלב בדרך. זכרו שאינכם לבד במסע הזה - מערכת רחבה של אנשי מקצוע, מתנדבים וארגונים כאן כדי לתמוך בכם ולסייע.'
      : 'We invite you to browse this guide, keep it handy, and use it as a tool at every stage of the journey. Remember that you are not alone in this journey - a wide network of professionals, volunteers, and organizations are here to support and assist you.',
    introSignature: isHebrew
      ? 'בברכת בריאות וחוזק,\nבן הראל, יו"ר\nמשעול החיים (ע.ר.) 58-0767721'
      : 'With wishes of health and strength,\nBen Harel, Chairman\nWalk of Life Foundation (Reg. No.) 58-0767721',
    tocTitle: isHebrew ? 'תוכן עניינים' : 'Table of Contents',
    chapter1: isHebrew ? 'רפואה פליאטיבית וחוק החולה הנוטה למות' : 'Palliative Medicine and the Dying Patient Law',
    chapter2: isHebrew ? 'זכויות מטופלים בגירים - המדריך המלא' : 'Adult Patient Rights - Complete Guide',
    chapter3: isHebrew ? 'זכויות ילדים חולים' : 'Rights of Sick Children',
    chapter4: isHebrew ? 'ארגוני סיוע רפואי פליאטיבי' : 'Palliative Care Support Organizations',
    chapter5: isHebrew ? 'ארגוני סיוע למחלות ספציפיות' : 'Disease-Specific Support Organizations',
    chapter6: isHebrew ? 'תמיכה נפשית ורוחנית' : 'Mental and Spiritual Support',
    chapter7: isHebrew ? 'מוסדות רפואיים מובילים' : 'Leading Medical Institutions',
    chapter8: isHebrew ? 'ארגוני מתנדבים ועמותות סיוע' : 'Volunteer Organizations and Support Associations',
    chapter9: isHebrew ? 'מוקדי מידע וזכויות' : 'Information and Rights Centers',
    chapter10: isHebrew ? 'נספח: טפסים וקישורים חשובים בשפות שונות' : 'Appendix: Important Forms and Links in Various Languages',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20" dir={dir}>
      {/* Header Section */}
      <section className="bg-primary/10 border-b-4 border-primary py-8">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <Link to="/patient-info">
              <Button variant="outline" size="sm">
                <ArrowRight className={`h-4 w-4 ${isHebrew ? 'ml-2 rotate-180' : 'mr-2'}`} />
                {t.backToPatientInfo}
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="sm">
                <Home className={`h-4 w-4 ${isHebrew ? 'ml-2' : 'mr-2'}`} />
                {t.home}
              </Button>
            </Link>
          </div>
          
          <div className="text-center">
            <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t.mainTitle}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
              {t.subtitle}
            </p>
            <p className="text-lg font-bold mb-2">{t.regNumber}</p>
            <div className="flex flex-wrap gap-4 justify-center text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+972515585368" className="hover:text-primary transition-colors">051-558-5368</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:office@wol.org.il" className="hover:text-primary transition-colors">office@wol.org.il</a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <a href="https://wol.org.il" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">www.wol.org.il</a>
              </div>
            </div>
            <div className="mt-4 text-sm">
              <p>{t.needVolunteers}</p>
              <div className="flex gap-4 justify-center mt-2">
                <a href="https://wol.org.il/donations/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t.donateClick}</a>
                <a href="https://wol.org.il/volunteering/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{t.volunteerClick}</a>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold">{t.courtesyYossi}</p>
            <p className="mt-2 text-sm">{t.lawyerInfo}</p>
            <p className="text-xs">{t.officeLocations}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-12">
        {/* Introduction */}
        <Card className="max-w-5xl mx-auto mb-8">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-2xl text-center">{t.introTitle}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 prose max-w-none">
            <p className="text-lg leading-relaxed">
              {t.introGreeting}
            </p>
            <p className="text-lg leading-relaxed">
              {t.introPara1}
            </p>
            <p className="text-lg leading-relaxed">
              {t.introPara2}
            </p>
            <p className="text-sm italic">
              {t.introNote}
            </p>
            <p className="text-lg leading-relaxed">
              {t.introPara3}
            </p>
            <p className="text-lg leading-relaxed font-bold whitespace-pre-line">
              {t.introSignature}
            </p>
          </CardContent>
        </Card>

        {/* Table of Contents */}
        <Card className="max-w-5xl mx-auto mb-8">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-2xl text-center">{t.tocTitle}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ol className="list-decimal list-inside space-y-2 text-lg">
              <li><a href="#chapter1" className="hover:text-primary transition-colors">{t.chapter1}</a></li>
              <li><a href="#chapter2" className="hover:text-primary transition-colors">{t.chapter2}</a></li>
              <li><a href="#chapter3" className="hover:text-primary transition-colors">{t.chapter3}</a></li>
              <li><a href="#chapter4" className="hover:text-primary transition-colors">{t.chapter4}</a></li>
              <li><a href="#chapter5" className="hover:text-primary transition-colors">{t.chapter5}</a></li>
              <li><a href="#chapter6" className="hover:text-primary transition-colors">{t.chapter6}</a></li>
              <li><a href="#chapter7" className="hover:text-primary transition-colors">{t.chapter7}</a></li>
              <li><a href="#chapter8" className="hover:text-primary transition-colors">{t.chapter8}</a></li>
              <li><a href="#chapter9" className="hover:text-primary transition-colors">{t.chapter9}</a></li>
              <li><a href="#chapter10" className="hover:text-primary transition-colors">{t.chapter10}</a></li>
            </ol>
          </CardContent>
        </Card>

        {/* All Chapters in Accordion for better navigation */}
        <Accordion type="multiple" className="max-w-5xl mx-auto space-y-4">
          
          {/* Chapter 1 */}
          <AccordionItem value="chapter1" id="chapter1" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              {isHebrew ? 'פרק 1: רפואה פליאטיבית וחוק החולה הנוטה למות' : 'Chapter 1: Palliative Medicine and the Dying Patient Law'}
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">מהי רפואה פליאטיבית?</h3>
                  <p className="mb-4">
                    הרפואה הפליאטיבית היא גישה רפואית כוללת, המתמקדת בשיפור איכות החיים של מטופלים המתמודדים עם מחלות מסכנות חיים ושל בני משפחותיהם.
                  </p>
                  
                  <h4 className="text-lg font-bold mb-3">מטרות הטיפול הפליאטיבי:</h4>
                  <ul className="list-disc pr-6 space-y-2 mb-4">
                    <li>הקלה על כאב ועל תסמינים גופניים מטרידים</li>
                    <li>תמיכה פסיכולוגית, חברתית ורוחנית</li>
                    <li>ליווי בקבלת החלטות רפואיות מורכבות</li>
                    <li>תמיכה במשפחה במהלך המחלה ולאחר הפטירה</li>
                  </ul>

                  <h4 className="text-lg font-bold mb-3">עקרונות מנחים:</h4>
                  <ul className="list-disc pr-6 space-y-2 mb-6">
                    <li>התייחסות למוות כתהליך טבעי</li>
                    <li>הטיפול אינו מכוון להאצת המוות או לדחייתו</li>
                    <li>שילוב טיפולים רפואיים פעילים לצד טיפול תומך</li>
                    <li>תחילת הליווי הפליאטיבי כבר מרגע האבחנה של מחלה חשוכת מרפא</li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">חוק החולה הנוטה למות, תשס"ו–2005</h3>
                  <p className="mb-4">
                    החוק נחקק בעקבות עבודת ועדה ציבורית בראשות פרופ' אברהם שטיינברג, ומטרתו לאזן בין קדושת החיים לבין האוטונומיה של החולה.
                  </p>

                  <h4 className="text-lg font-bold mb-3">הגדרות עיקריות:</h4>
                  <ul className="list-disc pr-6 space-y-2 mb-4">
                    <li><strong>חולה הנוטה למות</strong> – חולה הסובל ממחלה חשוכת מרפא, שתוחלת חייו הצפויה פחותה משישה חודשים</li>
                    <li><strong>חולה בשלב סופי</strong> – חולה שכשלו בו יותר מאיבר חיוני אחד, ותוחלת חייו פחותה משבועיים</li>
                  </ul>

                  <h4 className="text-lg font-bold mb-3">זכויות החולה לפי החוק:</h4>
                  <ul className="list-disc pr-6 space-y-2 mb-4">
                    <li>הימנעות מטיפול מאריך חיים – כגון הנשמה מלאכותית, דיאליזה, כימותרפיה או ניתוחים גדולים</li>
                    <li>הפסקת טיפול מחזורי – טיפולים הניתנים במועדים קבועים (כמו דיאליזה או כימותרפיה) ניתן להפסיק</li>
                    <li>הוראות מקדימות – אפשרות לקבוע מראש במסמך את רצון החולה לגבי טיפול רפואי עתידי</li>
                    <li>מינוי מיופה כוח רפואי – אדם אחר שיוסמך לקבל החלטות רפואיות בשם החולה בעת הצורך</li>
                  </ul>

                  <h4 className="text-lg font-bold mb-3">הבחנה חשובה:</h4>
                  <p className="mb-4">החוק מבחין בין סוגי טיפולים:</p>
                  <ul className="list-disc pr-6 space-y-2 mb-6">
                    <li>טיפולים מחזוריים (כמו דיאליזה או מתן כימותרפיה) – ניתן להפסיקם</li>
                    <li>טיפולים מתמשכים (כמו הנשמה מלאכותית רציפה) – החוק אינו מתיר הפסקה אקטיבית</li>
                  </ul>

                  <div className="bg-muted/50 p-4 rounded-lg mt-6">
                    <h4 className="text-lg font-bold mb-3">קישורים חשובים לחוק החולה הנוטה למות:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.nevo.co.il/law_html/law00/73974.htm" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          חוק החולה הנוטה למות - הנוסח המלא
                        </a>
                      </li>
                      <li>
                        <a href="https://www.gov.il/BlobFolder/service/dying-patient-request/he/services_dying_patient_request_doa_1_0708.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          טופס הנחיות רפואיות מקדימות
                        </a>
                      </li>
                      <li>
                        <a href="https://hug.org.il/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          מדריך לחולה סופני - הוספיס גליל עליון (050-5651920)
                        </a>
                      </li>
                      <li>
                        <a href="https://www.sabarhealth.co.il/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          מדריך לחולה הסופני – צבר רפואה (*2590)
                        </a>
                      </li>
                      <li>
                        <a href="https://hfsl.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          מדריך ההוספיס הנוצרי – סנט לואי בירושלים (02-626-4724)
                        </a>
                      </li>
                      <li>
                        <a href="https://he.hadassah.org.il/recovery/supportive-care-ht/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          מדריך לטיפול תומך של ביה"ח הדסה הר הצופים (02-5844682/7)
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          אתר "כל זכות" - אתר הזכויות של מדינת ישראל
                        </a>
                      </li>
                      <li>
                        <a href="https://call.gov.il/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          אתר "כל הבריאות" – המקום שלך לקבל תשובות ממשרד הבריאות
                        </a>
                      </li>
                      <li>
                        <a href="https://www.patients-rights.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          האגודה לזכויות החולה – מהן הזכויות שלי?
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 2 */}
          <AccordionItem value="chapter2" id="chapter2" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 2: זכויות מטופלים בגירים - המדריך המלא
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">חוק זכויות החולה</h3>
                  <div className="bg-muted/50 p-4 rounded-lg mb-6">
                    <h4 className="text-lg font-bold mb-3">קישורים מרכזיים:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.nevo.co.il/law_html/law00/71833.htm" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          📖 חוק זכויות החולה המלא
                        </a>
                      </li>
                      <li>
                        <a href="https://www.gov.il/he/pages/patient-rights-page" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          🏥 משרד הבריאות - הסבר על זכויות החולה
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kesher.org.il/knowledge_item/%d7%94%d7%9e%d7%a8%d7%9b%d7%96-%d7%94%d7%a7%d7%9c%d7%99%d7%a0%d7%99-%d7%9e%d7%96%d7%95%d7%a8-%d7%94%d7%a7%d7%9c%d7%99%d7%a0%d7%99%d7%a7%d7%94-%d7%9c%d7%96%d7%9b%d7%95%d7%99%d7%95%d7%aa-%d7%94%d7%97/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          ⚖️ הקליניקה לזכויות החולה - מרכז מזור
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">ארגונים לזכויות החולה</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border p-2 text-right">ארגון</th>
                          <th className="border p-2 text-right">טלפון</th>
                          <th className="border p-2 text-right">אימייל</th>
                          <th className="border p-2 text-right">שירותים</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2 font-bold">האגודה לזכויות החולה</td>
                          <td className="border p-2">📞 03-6022934</td>
                          <td className="border p-2">
                            <a href="mailto:info@patients-rights.org" className="text-primary hover:underline">info@patients-rights.org</a>
                          </td>
                          <td className="border p-2">סיוע משפטי, מיצוי זכויות, ייצוג</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">אתר "כל זכות"</td>
                          <td className="border p-2">🌐 באתר בלבד</td>
                          <td className="border p-2">
                            <a href="mailto:info@kolzchut.org.il" className="text-primary hover:underline">info@kolzchut.org.il</a>
                          </td>
                          <td className="border p-2">מאגר מידע מקיף על זכויות</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">מוקד "כל הבריאות"</td>
                          <td className="border p-2">📞 *5400 / 08-6241010</td>
                          <td className="border p-2">
                            <a href="mailto:Call.Habriut@moh.health.gov.il" className="text-primary hover:underline">Call.Habriut@moh.health.gov.il</a>
                          </td>
                          <td className="border p-2">מידע על זכויות רפואיות 24/7</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">זכויות כלכליות</h3>
                  <div className="bg-muted/50 p-4 rounded-lg mb-4">
                    <h4 className="text-lg font-bold mb-3">קישורי ביטוח לאומי:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.btl.gov.il/Pages/default.aspx" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          🏛️ אתר הביטוח הלאומי
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/%D7%A7%D7%A6%D7%91%D7%AA_%D7%A0%D7%9B%D7%95%D7%AA_%D7%9B%D7%9C%D7%9C%D7%99%D7%AA" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          💰 קצבת נכות כללית
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/%D7%A7%D7%91%D7%9C%D7%AA_%D7%92%D7%9E%D7%9C%D7%AA_%D7%A1%D7%99%D7%A2%D7%95%D7%93_%D7%91%D7%9B%D7%A1%D7%A3" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          🏥 גמלת סיעוד
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/%D7%92%D7%9E%D7%9C%D7%AA_%D7%A0%D7%99%D7%99%D7%93%D7%95%D7%AA" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          🚗 ניידות
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border p-2 text-right">ארגון</th>
                          <th className="border p-2 text-right">טלפון</th>
                          <th className="border p-2 text-right">אימייל</th>
                          <th className="border p-2 text-right">שירותים</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2 font-bold">יד מכוונת (ביטוח לאומי)</td>
                          <td className="border p-2">📞 *2496</td>
                          <td className="border p-2">
                            <a href="https://www.btl.gov.il/snifim/Pages/ResimaYaMecavenet.aspx" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">רשימת מרכזי יד מכוונת</a>
                          </td>
                          <td className="border p-2">ייעוץ והכנה לוועדות רפואיות</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">מוקד ביטוח לאומי</td>
                          <td className="border p-2">📞 *6050 או 04-8812345</td>
                          <td className="border p-2">
                            <a href="mailto:mirshamb@nioi.gov.il" className="text-primary hover:underline">mirshamb@nioi.gov.il</a>
                          </td>
                          <td className="border p-2">קו מידע וייעוץ</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">זכויות בעבודה</h3>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="text-lg font-bold mb-3">קישורים חשובים:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.nevo.co.il/law_html/law00/71572.htm" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          📋 חוק דמי מחלה
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/%D7%99%D7%9E%D7%99_%D7%9E%D7%97%D7%9C%D7%94" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          💼 שאלות ותשובות - ימי מחלה
                        </a>
                      </li>
                      <li>
                        <a href="https://www.kolzchut.org.il/he/%D7%AA%D7%A2%D7%A1%D7%95%D7%A7%D7%AA_%D7%90%D7%A0%D7%A9%D7%99%D7%9D_%D7%A2%D7%9D_%D7%9E%D7%95%D7%92%D7%91%D7%9C%D7%95%D7%99%D7%95%D7%AA" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          🏢 זכויות עובדים עם מוגבלות
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 3 */}
          <AccordionItem value="chapter3" id="chapter3" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 3: זכויות ילדים חולים
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">ארגוני סיוע מרכזיים לילדים חולים</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border p-2 text-right">ארגון</th>
                          <th className="border p-2 text-right">טלפון</th>
                          <th className="border p-2 text-right">אימייל</th>
                          <th className="border p-2 text-right">שירותים</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2 font-bold">עמותת חיים</td>
                          <td className="border p-2">📞 03-6120494</td>
                          <td className="border p-2">
                            <a href="mailto:hayim@hayim.org.il" className="text-primary hover:underline">hayim@hayim.org.il</a>
                          </td>
                          <td className="border p-2">תמיכה בילדי סרטן</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">זכרון מנחם</td>
                          <td className="border p-2">📞 02-6433001</td>
                          <td className="border p-2">
                            <a href="mailto:info@zichron.org" className="text-primary hover:underline">info@zichron.org</a>
                          </td>
                          <td className="border p-2">תמיכה במגזר הדתי</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">רחשי לב</td>
                          <td className="border p-2">📞 08-8523805</td>
                          <td className="border p-2">
                            <a href="mailto:rechasheilev@gmail.com" className="text-primary hover:underline">rechasheilev@gmail.com</a>
                          </td>
                          <td className="border p-2">סיוע במגזר החרדי</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">Make-A-Wish ישראל</td>
                          <td className="border p-2">📞 09-760-2848</td>
                          <td className="border p-2">
                            <a href="mailto:maw@makeawish.org.il" className="text-primary hover:underline">maw@makeawish.org.il</a>
                          </td>
                          <td className="border p-2">הגשמת משאלות</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">גדולים מהחיים</td>
                          <td className="border p-2">📞 03-6195977</td>
                          <td className="border p-2">
                            <a href="mailto:gdolim.org@gmail.com" className="text-primary hover:underline">gdolim.org@gmail.com</a>
                          </td>
                          <td className="border p-2">אירועי רווחה</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">מרכזי טיפול בילדים</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border p-2 text-right">מרכז</th>
                          <th className="border p-2 text-right">טלפון</th>
                          <th className="border p-2 text-right">מיקום</th>
                          <th className="border p-2 text-right">התמחות</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2 font-bold">מרכז שניידר</td>
                          <td className="border p-2">📞 03-9253695</td>
                          <td className="border p-2">פתח תקווה</td>
                          <td className="border p-2">המטו-אונקולוגיה</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">היחידה להתערבות במשבר - שניידר</td>
                          <td className="border p-2">📞 03-9253720</td>
                          <td className="border p-2">פתח תקווה</td>
                          <td className="border p-2">בריאות נפש</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">תמיכה בחינוך לילדים חולים</td>
                          <td className="border p-2">📞 *6552 או 073-3983960 (שלוחה 7)</td>
                          <td className="border p-2">ירושלים</td>
                          <td className="border p-2">מידע ושירותים להורי תלמידים</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 4 - Continue pattern */}
          <AccordionItem value="chapter4" id="chapter4" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 4: ארגוני סיוע רפואי פליאטיבי - רשימה מלאה
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <p className="text-lg mb-4">פרק זה כולל מידע מקיף על:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>האגודה למלחמה בסרטן - תמיכה מקיפה</li>
                <li>מרכזי הוספיס מובילים ברחבי הארץ</li>
                <li>חברות סיעוד וטיפול ביתי</li>
                <li>חברות ניטור רפואי</li>
                <li>שירותי הסעה רפואית</li>
              </ul>
              <div className="bg-primary/5 p-4 rounded-lg mt-6">
                <p className="text-sm">
                  למידע מפורט על כל הארגונים עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 5 */}
          <AccordionItem value="chapter5" id="chapter5" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 5: ארגוני סיוע למחלות ספציפיות
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <p className="text-lg mb-4">רשימה מקיפה של ארגונים המתמחים במחלות ספציפיות:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>מחלות אונקולוגיות - ארגוני סרטן</li>
                <li>מחלות נוירולוגיות - פרקינסון, ALS, MS</li>
                <li>מחלות לב וכלי דם</li>
                <li>מחלות ריאה</li>
                <li>מחלות כליה</li>
                <li>מחלות נדירות</li>
              </ul>
              <div className="bg-primary/5 p-4 rounded-lg mt-6">
                <p className="text-sm">
                  למידע מפורט על כל הארגונים עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 6 */}
          <AccordionItem value="chapter6" id="chapter6" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 6: תמיכה נפשית ורוחנית
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <p className="text-lg mb-4">שירותי תמיכה נפשית ורוחנית זמינים 24/7:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>קווי עזרה נפשית - ער"ן 1201</li>
                <li>שירותי פסיכולוגיה קלינית</li>
                <li>תמיכה רוחנית - כל הדתות</li>
                <li>קבוצות תמיכה למשפחות</li>
                <li>ייעוץ רוחני ופילוסופי</li>
              </ul>
              <div className="bg-primary/5 p-4 rounded-lg mt-6">
                <p className="text-sm">
                  למידע מפורט על כל השירותים עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 7 */}
          <AccordionItem value="chapter7" id="chapter7" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 7: מוסדות רפואיים מובילים
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <p className="text-lg mb-4">מוסדות רפואיים מובילים עם מחלקות פליאטיביות:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>בתי חולים כלליים עם מחלקות פליאטיביות</li>
                <li>מרכזים רפואיים אקדמיים</li>
                <li>בתי חולים גריאטריים</li>
                <li>מוסדות סיעודיים</li>
                <li>מרפאות קהילתיות מתקדמות</li>
              </ul>
              <div className="bg-primary/5 p-4 rounded-lg mt-6">
                <p className="text-sm">
                  למידע מפורט על כל המוסדות עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 8 */}
          <AccordionItem value="chapter8" id="chapter8" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 8: ארגוני מתנדבים ועמותות סיוע
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <p className="text-lg mb-4">ארגוני מתנדבים וסיוע קהילתי:</p>
              <ul className="list-disc pr-6 space-y-2">
                <li>יד שרה - השאלת ציוד רפואי</li>
                <li>עזר מציון - שירותי רווחה</li>
                <li>משפחה לכל ילד - תמיכה משפחתית</li>
                <li>גמחי רפואה קהילתיים</li>
                <li>ארגוני התנדבות מקומיים</li>
              </ul>
              <div className="bg-primary/5 p-4 rounded-lg mt-6">
                <p className="text-sm">
                  למידע מפורט על כל הארגונים עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 9 */}
          <AccordionItem value="chapter9" id="chapter9" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 9: מוקדי מידע וזכויות
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">מוקדי מידע מרכזיים</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-muted">
                          <th className="border p-2 text-right">שירות</th>
                          <th className="border p-2 text-right">טלפון</th>
                          <th className="border p-2 text-right">זמינות</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2 font-bold">ביטוח לאומי</td>
                          <td className="border p-2">*6050</td>
                          <td className="border p-2">24/7</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">משרד הבריאות</td>
                          <td className="border p-2">*5400</td>
                          <td className="border p-2">24/7</td>
                        </tr>
                        <tr>
                          <td className="border p-2 font-bold">משרד הרווחה</td>
                          <td className="border p-2">118</td>
                          <td className="border p-2">24/7</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="bg-primary/5 p-4 rounded-lg">
                  <p className="text-sm">
                    למידע מפורט על כל המוקדים עם פרטי קשר מלאים, אנא פנו למשרדנו: 051-558-5368
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Chapter 10 */}
          <AccordionItem value="chapter10" id="chapter10" className="bg-card rounded-lg border-2 scroll-mt-20">
            <AccordionTrigger className="px-6 hover:no-underline text-xl font-bold">
              פרק 10: נספח - טפסים וקישורים חשובים בשפות שונות
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">טפסים רפואיים-חוקיים חשובים</h3>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="text-lg font-bold mb-3">הוראות מקדימות / הנחיות רפואיות מקדימות:</h4>
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.gov.il/BlobFolder/service/dying-patient-request/he/services_dying_patient_request_doa_1_0708.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          טופס הנחיות רפואיות מקדימות לטיפול רפואי עתידי
                        </a>
                      </li>
                      <li>
                        <a href="https://www.gov.il/he/departments/units/advance_healthcare_directives/govil-landing-page" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          הליך הגשת ההנחיות למרכז להנחיות רפואיות מקדימות
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">ייפויי כוח מתמשך ומשפטי</h3>
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <ul className="space-y-2">
                      <li>
                        <a href="https://www.gov.il/he/departments/topics/continuous_power_of_attorney_agor/govil-landing-page" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          ייפוי כוח מתמשך - מידע כללי
                        </a>
                      </li>
                      <li>
                        <a href="https://www.gov.il/he/service/edit_and_deposit_continuous_power_of_attorney" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          עריכה והפקדה של ייפוי כוח מתמשך
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-xl font-bold mb-4">שפות זמינות</h3>
                  <p className="mb-4">האוגדן המלא כולל מידע בשפות הבאות:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">🇷🇺 רוסית</h4>
                      <p className="text-sm">מידע מלא לקהילה דוברת רוסית</p>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">🇫🇷 צרפתית</h4>
                      <p className="text-sm">Accompagnement en français</p>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">🇬🇧 אנגלית</h4>
                      <p className="text-sm">English Language Support</p>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">🇪🇹 אמהרית</h4>
                      <p className="text-sm">የአማርኛ ቋንቋ ድጋፍ</p>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">✡️ יידיש</h4>
                      <p className="text-sm">באַגלייטונג אויף יידיש</p>
                    </div>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <h4 className="font-bold mb-2">🇸🇦 ערבית</h4>
                      <p className="text-sm">دعم باللغة العربية</p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/10 p-6 rounded-lg mt-6">
                  <h4 className="text-xl font-bold mb-3">למידע מפורט בכל השפות</h4>
                  <p className="mb-4">
                    האוגדן המלא כולל למעלה מ-90 קישורים ישירים, 25+ מוקדי שירות, 20+ עמותות סיוע, ומידע מעודכן לשנת 2025 בכל השפות.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild>
                      <a href="tel:+972515585368">
                        <Phone className="h-4 w-4 ml-2" />
                        התקשרו: 051-558-5368
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <a href="mailto:office@wol.org.il">
                        <Mail className="h-4 w-4 ml-2" />
                        שלחו מייל
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          
        </Accordion>

        {/* Emergency Contacts Card */}
        <Card className="max-w-5xl mx-auto mt-8 bg-destructive/10 border-destructive">
          <CardHeader>
            <CardTitle className="text-2xl text-center">מספרי חירום חשובים</CardTitle>
          </CardHeader>
          <CardContent className="text-center" dir="rtl">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-card rounded-lg">
                <h4 className="font-bold mb-2">מגן דוד אדום</h4>
                <p className="text-2xl font-bold text-destructive">101</p>
              </div>
              <div className="p-4 bg-card rounded-lg">
                <h4 className="font-bold mb-2">משטרה</h4>
                <p className="text-2xl font-bold text-destructive">100</p>
              </div>
              <div className="p-4 bg-card rounded-lg">
                <h4 className="font-bold mb-2">כבאות והצלה</h4>
                <p className="text-2xl font-bold text-destructive">102</p>
              </div>
              <div className="p-4 bg-card rounded-lg">
                <h4 className="font-bold mb-2">ער"ן - עזרה ראשונה נפשית</h4>
                <p className="text-2xl font-bold text-destructive">1201</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact CTA */}
        <Card className="max-w-5xl mx-auto mt-8">
          <CardContent className="pt-6 text-center" dir="rtl">
            <h3 className="text-2xl font-bold mb-4">צריכים עזרה נוספת?</h3>
            <p className="text-lg mb-6">
              צוות עמותת משעול החיים כאן בשבילכם
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <a href="tel:+972515585368">
                  <Phone className="h-5 w-5 ml-2" />
                  התקשרו אלינו: 051-558-5368
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="mailto:office@wol.org.il">
                  <Mail className="h-5 w-5 ml-2" />
                  שלחו לנו מייל
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
