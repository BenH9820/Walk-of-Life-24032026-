import { FileText, Heart, Users, Phone, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect } from 'react';

export default function PatientInfo() {
  const { language, t } = useLanguage();
  
  // Handle hash navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient" dir={language === 'en' ? 'ltr' : 'rtl'}>
            {language === 'en' ? 'Patient Information' : 'מידע למטופל'}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" dir={language === 'en' ? 'ltr' : 'rtl'}>
            {language === 'en' ? 'Essential information and tools to support you on your journey.' : 'מידע חשוב וכלים שיסייעו לכם במסע'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="card-elevated bg-primary/30 border-primary border-4 shadow-lg shadow-primary/20 animate-[pulse_1.5s_ease-in-out_infinite]">
            <CardHeader>
              <Heart className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="text-foreground font-black text-xl" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'Your Rights' : 'הזכויות שלך'}
              </CardTitle>
              <CardDescription className="font-semibold" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' 
                  ? 'For every patient and family — our website includes a comprehensive guide containing all your legal rights, protections, and available resources, gathered in one accessible place.'
                  : 'למען כל מטופל ומשפחה – באוגדן שבאתר תמצאו את כל הזכויות, ההגנות והאפשרויות שמגיעות לכם על פי חוק, במקום אחד ונגיש'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="default" 
                className="w-full font-bold text-base"
                asChild
              >
                <Link to="/patient-rights-handbook">
                  <FileText className="ml-2 h-4 w-4" />
                  {t.patientInfo.patientRightsGuide}
                </Link>
              </Button>
              <p className="text-sm text-muted-foreground mt-4 text-center leading-relaxed" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <strong>{language === 'en' ? 'Disclaimer:' : 'הבהרה:'}</strong> {language === 'en' 
                  ? 'The information in this guide is currently available in Hebrew only. It will soon be translated into English, Russian, Arabic, and Amharic and made accessible in all languages. The content is provided for reference purposes only. The Walk of Life Foundation (RA) bears no responsibility for the content, services, or any outcomes resulting from the use of this information.'
                  : 'המידע באוגדן הוא לצורכי הפניה בלבד. עמותת משעול החיים (ע"ר) אינה נושאת באחריות לתוכן, לשירותים או לתוצאות השימוש במידע.'
                }
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'With dignity, compassion, and love' : 'בכבוד, חמלה ואהבה'}
              </CardTitle>
              <CardDescription dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' 
                  ? 'The foundation enables every terminally ill patient and their family to express and fulfill their final wish, in the spirit of the law and the image of humanity.'
                  : 'העמותה מאפשרת לכל מטופל נוטה למות ולמשפחתו לבקש את משאלתו האחרונה, ברוח החוק ובצלם האדם'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="default" 
                className="w-full"
                onClick={() => window.open('https://lovable.dev/projects/8f4a2962-85db-4cda-94b6-b807459f1cda', '_blank')}
              >
                <Heart className="ml-2 h-4 w-4" />
                {language === 'en' ? 'Read More' : 'קרא עוד'}
                <ExternalLink className="mr-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="card-elevated">
            <CardHeader>
              <Phone className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="font-bold" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'Contact Us' : 'יצירת קשר'}
              </CardTitle>
              <CardDescription className="font-semibold" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'Our team is available to assist you with any question or request for support.' : 'הצוות שלנו זמין עבורך בכל שאלה או בקשה לסיוע'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+972515585368" className="text-sm font-bold hover:text-primary transition-colors">
                  {language === 'en' ? '📞 +972-51-558-5368' : '051-558-5368'}
                </a>
              </div>
              <div className="space-y-2">
                <Link to="/my-wish">
                  <Button variant="outline" className="w-full font-bold" size="sm">
                    <Heart className="ml-2 h-4 w-4" />
                    {language === 'en' ? 'Make a Wish' : 'למשאלה'}
                  </Button>
                </Link>
                <Link to="/donate">
                  <Button variant="outline" className="w-full font-bold" size="sm">
                    <Heart className="ml-2 h-4 w-4" />
                    {language === 'he' ? 'תרמו עכשיו' : 
                     language === 'en' ? 'Donate Now' :
                     language === 'ru' ? 'Пожертвуйте сейчас' :
                     language === 'fr' ? 'Faites un don maintenant' :
                     language === 'ar' ? 'تبرع الآن' :
                     'አሁን ለገሱ'}
                  </Button>
                </Link>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground font-semibold mb-1" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {language === 'en' ? 'Foundation Office:' : 'למשרד העמותה:'}
                </p>
                <a 
                  href="mailto:office@wol.org.il" 
                  className="text-sm font-bold hover:text-primary transition-colors break-all"
                >
                  office@wol.org.il
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-4xl mx-auto card-elevated">
          <CardHeader>
            <FileText className="h-10 w-10 text-primary mb-2" />
            <CardTitle>שאלות נפוצות</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {/* שאלות כלליות על טיפול פליאטיבי */}
              <AccordionItem value="item-1">
                <AccordionTrigger>מהו טיפול פליאטיבי ומה מטרתו?</AccordionTrigger>
                <AccordionContent>
                  הטיפול הפליאטיבי נועד להקל על הסבל הפיזי, הנפשי והרוחני של מטופלים במחלות חשוכות מרפא ולשפר את איכות חייהם — בבית, במוסד רפואי או בהוספיס.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>באיזה שלב אפשר להתחיל טיפול פליאטיבי?</AccordionTrigger>
                <AccordionContent>
                  הטיפול ניתן בכל שלב של מחלה מתקדמת — ואפשר לשלבו גם לצד טיפולים רפואיים אחרים. המטרה היא לייצר שקט, נוחות ומשמעות בזמן שנותר.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>מה ההבדל בין טיפול פליאטיבי לבין הוספיס?</AccordionTrigger>
                <AccordionContent>
                  הטיפול הפליאטיבי הוא הגישה הכוללת תומכת באדם ובמשפחה. "הוספיס" הוא מסגרת טיפולית פליאטיבית — ביתית או מוסדית — עבור חולים הנמצאים בשלב הסופני.
                </AccordionContent>
              </AccordionItem>

              {/* שאלות רגשיות-חברתיות */}
              <AccordionItem value="item-4">
                <AccordionTrigger>כיצד ניתן לעזור לבן משפחה הנמצא לקראת סוף חייו?</AccordionTrigger>
                <AccordionContent>
                  התמיכה הרגשית היא חלק מהטיפול: הקשיבו, שהו בסמוך אליו, כבדו את רצונו וסייעו לו לבטא פחדים, מחשבות וזיכרונות. נוכחות רגועה ובטוחה חשובה לא פחות מטיפול רפואי.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>איך לדבר עם אדם הנוטה למות?</AccordionTrigger>
                <AccordionContent>
                  בשיח גלוי, כנה ומכבד – יש להקשיב לרצונותיו ולשדר ביטחון, לא מהפחד לדבר, אלא מהרגשת הליווי והאהבה. חשוב גם לשים לב לתקשורת לא מילולית (מבט, מגע, הדגשת נוכחות).
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger>איזו תמיכה יכולה המשפחה לקבל מהעמותה?</AccordionTrigger>
                <AccordionContent>
                  תמיכה רגשית, ייעוץ בעריכת והגשת טפסים רפואיים, סיוע מול גורמים חברתיים, וליווי מתנדבים לשיח רוחני או חברתי אישי.
                </AccordionContent>
              </AccordionItem>

              {/* שאלות רפואיות */}
              <AccordionItem value="item-7">
                <AccordionTrigger>מי מורשה לטפל במטופל הנוטה למות?</AccordionTrigger>
                <AccordionContent>
                  מטופלים זכאים לטיפול וליווי מרופאים, אחיות ועובדים סוציאליים שעברו הכשרה פליאטיבית. ניתן לבקש מרופא המשפחה הפניה לשירות טיפול תומך בקהילה.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger>מהן זכויות המטופל לפי חוק החולה הנוטה למות?</AccordionTrigger>
                <AccordionContent>
                  החוק מאפשר לקבוע מראש את רצונותיו לגבי טיפולים מאריכי חיים, שימוש באמצעי תמיכה נשימתית, או בחירה להפסיק טיפולים חודרניים – בהסכמה מלאה בלבד.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-9">
                <AccordionTrigger>האם טיפול פליאטיבי נכלל בסל הבריאות?</AccordionTrigger>
                <AccordionContent>
                  כן. כל קופות החולים בישראל מחויבות לספק טיפול פליאטיבי ביתי או במסגרת מוסדית, ללא עלות נוספת.
                </AccordionContent>
              </AccordionItem>

              {/* שאלות לוגיסטיות ומעשיות */}
              <AccordionItem value="item-10">
                <AccordionTrigger>מה ניתן להכין מראש לקראת סיום החיים?</AccordionTrigger>
                <AccordionContent>
                  מסמכים חשובים: ייפוי כוח מתמשך, הנחיות רפואיות מקדימות, צוואה, ובחירת הקבורה — דתית, אזרחית או אלטרנטיבית. ניתן לתאם את כל אלה בעזרת העמותה.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-11">
                <AccordionTrigger>אילו אפשרויות קבורה קיימות בישראל?</AccordionTrigger>
                <AccordionContent>
                  אפשר לבחור בקבורה דתית (באמצעות חברה קדישא), קבורה אזרחית (כגון "עלי שלכת", "מנוחה נכונה"), או קבורה אלטרנטיבית אזורית לפי העדפת המשפחה והנפטר.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-12">
                <AccordionTrigger>האם יש ליווי לאחר הפטירה?</AccordionTrigger>
                <AccordionContent>
                  כן. משפחות רבות בוחרות בליווי רגשי לאחר האובדן (עובדים סוציאליים, קבוצות שכול ומשאבי עמותה).
                </AccordionContent>
              </AccordionItem>

              {/* שאלות על תמיכה רוחנית */}
              <AccordionItem value="item-13">
                <AccordionTrigger>מה כוללת תמיכה רוחנית בעמותה?</AccordionTrigger>
                <AccordionContent>
                  שיחות עם מתנדבים בעלי הכשרה רוחנית לגיבוש משמעות, סליחה ופרידה; עיבוד אמונה, פחד ומחשבות על מוות. התמיכה מותאמת לכל השקפה רוחנית או תרבותית.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg text-center">
              <p className="text-sm text-muted-foreground mb-3" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' 
                  ? 'Any question not listed here can be directed to the foundation through our online contact form or through a certified palliative care consultant.'
                  : 'כל שאלה שאינה מופיעה כאן ניתן להפנות לעמותה דרך טופס פנייה מקוון או באמצעות יועץ פליאטיבי מוסמך.'
                }
              </p>
              <Link to="/contact">
                <Button variant="default">
                  <Phone className="ml-2 h-4 w-4" />
                  {language === 'en' ? 'To contact a foundation representative – click here' : 'ליצירת קשר עם נציג העמותה – לחצו כאן'}
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
