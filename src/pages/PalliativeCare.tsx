import { Link } from 'react-router-dom';
import { Stethoscope, Heart, Sparkles, Users, Scale, Globe, Brain, ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import palliativeCareLogo from '@/assets/palliative-care-logo.png';
import palliativeCareSocietyLogo from '@/assets/palliative-care-society-logo.png';
import brookdaleLogo from '@/assets/brookdale-logo.png';
import mashulatHayeledLogo from '@/assets/logo-mashulat-hayeled.png';
import NewsTicker from '@/components/palliative/NewsTicker';

const dimensions = [
  {
    id: 'medical',
    title: { he: 'רפואי', en: 'Medical' },
    emoji: '🩺',
    icon: Stethoscope,
    description: { he: 'גוף ונוחות – הקלה על כאב ותסמינים פיזיים', en: 'Body & Comfort – Relief from pain and physical symptoms' },
    color: 'sage',
    bgClass: 'bg-sage-50 hover:bg-sage-100',
    borderClass: 'border-sage-200',
    iconClass: 'bg-sage-600 text-white',
    path: '/palliative-care/medical',
  },
  {
    id: 'emotional',
    title: { he: 'רגשי', en: 'Emotional' },
    emoji: '💬',
    icon: Heart,
    description: { he: 'לב והקשבה – תמיכה רגשית ונפשית', en: 'Heart & Listening – Emotional and mental support' },
    color: 'lavender',
    bgClass: 'bg-lavender-50 hover:bg-lavender-100',
    borderClass: 'border-lavender-200',
    iconClass: 'bg-lavender-600 text-white',
    path: '/palliative-care/emotional',
  },
  {
    id: 'spiritual',
    title: { he: 'רוחני', en: 'Spiritual' },
    emoji: '🕊️',
    icon: Sparkles,
    description: { he: 'משמעות ושלווה פנימית – חיפוש אחר תכלית', en: 'Meaning & Inner Peace – Searching for purpose' },
    color: 'gold',
    bgClass: 'bg-gold-50 hover:bg-gold-100',
    borderClass: 'border-gold-200',
    iconClass: 'bg-gold-600 text-white',
    path: '/palliative-care/spiritual',
  },
  {
    id: 'family',
    title: { he: 'משפחה ומטפלים', en: 'Family & Caregivers' },
    emoji: '👨‍👩‍👧',
    icon: Users,
    description: { he: 'יחד במסע – תמיכה למשפחה ולמטפלים', en: 'Together on the Journey – Support for family and caregivers' },
    color: 'blue',
    bgClass: 'bg-blue-50 hover:bg-blue-100',
    borderClass: 'border-blue-200',
    iconClass: 'bg-blue-600 text-white',
    path: '/palliative-care/family',
  },
  {
    id: 'legal',
    title: { he: 'משפטי וזכויות', en: 'Legal & Rights' },
    emoji: '⚖️',
    icon: Scale,
    description: { he: 'חוק לצד האדם – זכויות, מסמכים ומשפט', en: 'Law by Your Side – Rights, documents and legal matters' },
    color: 'purple',
    bgClass: 'bg-purple-50 hover:bg-purple-100',
    borderClass: 'border-purple-200',
    iconClass: 'bg-purple-600 text-white',
    path: '/palliative-care/legal',
  },
  {
    id: 'community',
    title: { he: 'קהילתי', en: 'Community' },
    emoji: '🌍',
    icon: Globe,
    description: { he: 'חמלה בקהילה – תמיכה חברתית ומעורבות', en: 'Compassion in the Community – Social support and involvement' },
    color: 'emerald',
    bgClass: 'bg-emerald-50 hover:bg-emerald-100',
    borderClass: 'border-emerald-200',
    iconClass: 'bg-emerald-600 text-white',
    path: '/palliative-care/community',
  },
  {
    id: 'cognitive',
    title: { he: 'קוגניטיבי ותקשורת', en: 'Cognitive & Communication' },
    emoji: '🧠',
    icon: Brain,
    description: { he: 'דיבור ללא מילים – תקשורת כאשר השפה נעלמת', en: 'Speaking Without Words – Communication when language fades' },
    color: 'indigo',
    bgClass: 'bg-indigo-50 hover:bg-indigo-100',
    borderClass: 'border-indigo-200',
    iconClass: 'bg-indigo-600 text-white',
    path: '/palliative-care/cognitive',
  },
];

export default function PalliativeCare() {
  const { language, t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-10 sm:py-14 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gradient-bg.jpg')] opacity-5 bg-cover bg-center" />
        
        <div className="container relative px-3 sm:px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
            
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-gradient font-heebo leading-tight" dir={language === 'en' ? 'ltr' : 'rtl'}>
              {language === 'en' ? 'Palliative Care' : 'הטיפול הפליאטיבי'}
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-assistant font-bold leading-relaxed max-w-3xl mx-auto px-2" dir={language === 'en' ? 'ltr' : 'rtl'}>
              {language === 'en' 
                ? 'Palliative care is not about death — it\'s about life itself.'
                : 'הטיפול הפליאטיבי אינו עוסק בסוף החיים ,אלא בחיים עצמם'
              }
            </p>
            
            <p className="text-lg text-muted-foreground font-assistant max-w-2xl mx-auto" dir={language === 'en' ? 'ltr' : 'rtl'}>
              {language === 'en'
                ? 'It helps a person experience peace, connection, love, and meaning even in the moments when the body grows weaker, yet the soul still longs to live.'
                : 'הוא עוזר לאדם לחוות שלווה, קשר, אהבה ומשמעות גם ברגעים שבהם הגוף נחלש, אך הנשמה מבקשת להמשיך ולחיות'
              }
            </p>

            {/* Disclaimer */}
            <div className="mt-8 max-w-3xl mx-auto">
              <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 shadow-sm">
                <div className="flex items-start gap-2">
                  <span className="text-lg">⚠️</span>
                  <div className={`${language === 'en' ? 'text-left' : 'text-right'} flex-1`} dir={language === 'en' ? 'ltr' : 'rtl'}>
                    <h3 className="font-bold text-amber-900 mb-1 font-heebo text-sm">
                      {language === 'en' ? 'Disclaimer' : 'הצהרת אחריות'}
                    </h3>
                    <p className="text-amber-800 font-assistant text-xs leading-relaxed">
                      {language === 'en' 
                        ? 'The information presented on this website is intended for general informational purposes only and does not constitute medical, legal, or professional advice. The organization assumes no responsibility for any use of this information. Please consult qualified professionals before making medical, legal, or other decisions.'
                        : 'המידע המוצג באתר זה מיועד למטרות מידע כללי בלבד ואינו מהווה ייעוץ רפואי, משפטי או מקצועי. העמותה אינה נושאת באחריות לכל שימוש במידע זה. יש להתייעץ עם אנשי מקצוע מוסמכים בטרם קבלת החלטות בנושאים רפואיים, משפטיים או אחרים.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Main Introduction */}
      <section className="container py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <Card className="border-2 border-teal-500 shadow-lg">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-2xl text-center font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'What Is Palliative Care?' : 'מהו טיפול פליאטיבי?'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4 font-assistant text-base leading-relaxed" dir={language === 'en' ? 'ltr' : 'rtl'}>
              <p>
                <strong className="text-primary">
                  {language === 'en' ? 'Palliative care' : 'טיפול פליאטיבי (Palliative Care)'}
                </strong> {language === 'en' 
                  ? 'is a comprehensive medical and human approach designed to alleviate the suffering of people facing serious or life-limiting illnesses and to improve the quality of life for both patients and their families.'
                  : 'הוא גישה רפואית-אנושית כוללת שמטרתה להקל על סבלם של אנשים המתמודדים עם מחלות קשות או חשוכות מרפא, ולשפר את איכות חייהם ואת איכות חיי משפחותיהם.'
                }
              </p>
              <p>
                {language === 'en'
                  ? 'Rather than focusing solely on the disease, palliative care centers on the person as a whole — addressing their physical, emotional, social, and spiritual needs. It integrates medicine, psychology, social work, and spirituality, and is most often delivered by a multidisciplinary team.'
                  : 'הטיפול הפליאטיבי אינו מתמקד עוד רק במחלה, אלא '
                }
                {language === 'he' && <strong>באדם עצמו</strong>}
                {language === 'he' && ': בצרכים הפיזיים, הרגשיים, החברתיים והרוחניים שלו. הוא משלב בין רפואה, פסיכולוגיה, סוציולוגיה ורוח — ומיושם לרוב על ידי צוות רב־תחומי.'}
              </p>
            </CardContent>
          </Card>

          {/* Brookdale Statistics Section */}
          <Card className="border-2 shadow-lg bg-gradient-to-br from-blue-50/30 to-purple-50/30">
            <CardHeader className="bg-gradient-to-l from-blue-100/50 to-purple-100/50 border-b">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle className="text-xl font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {language === 'en' ? 'The State of Palliative Care in Israel' : 'מצב הטיפול הפליאטיבי בישראל'}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-assistant">
                    {language === 'en' ? 'Source:' : 'מקור המידע:'}
                  </span>
                  <img src={brookdaleLogo} alt={language === 'en' ? 'Brookdale Institute' : 'מכון ברוקדייל'} className="h-8 object-contain" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6 font-assistant text-sm leading-relaxed" dir={language === 'en' ? 'ltr' : 'rtl'}>
              
              <div className="space-y-3">
                <h4 className="font-bold text-base text-primary font-heebo">
                  {language === 'en' ? 'Infrastructure and Bed Capacity' : 'תשתיות וקיבולת אשפוזית'}
                </h4>
                <p>
                  {language === 'en' 
                    ? "Israel faces a significant shortage of palliative care beds and infrastructure. As of today, there are 11 home hospice units (providing in-home palliative care) and only two inpatient hospice departments, with a total of about 44 beds nationwide. This represents a very low ratio — just 1.1 inpatient hospice beds per 100,000 residents."
                    : 'ישראל מתמודדת עם מחסור משמעותי במיטות ובתשתיות לטיפול פליאטיבי. נכון להיום, קיימות במדינה 11 יחידות הוספיס בית (טיפול פליאטיבי ביתי) ושתי מחלקות הוספיס אשפוזי עם סך של כ-44 מיטות בלבד. זהו שיעור נמוך במיוחד של 1.1 מיטות הוספיס אשפוזי לכל 100,000 תושבים.'
                  }
                </p>
                <p className="text-xs">
                  {language === 'en'
                    ? 'Earlier studies showed that Israel once operated three inpatient hospices (in Jerusalem, Tel Aviv, and Haifa) with around 80 beds, serving approximately 1,000 patients per year. The existing inpatient hospice wards are located at Sheba Medical Center (Tel Hashomer), Hadassah Mount Scopus Hospital, and the French Hospital.'
                    : 'לפי מחקר מוקדם יותר, פעלו בישראל שלוש יחידות הוספיס אשפוזי (בירושלים, תל אביב וחיפה) עם כ-80 מיטות, שטיפלו בכ-1,000 מטופלים בשנה. המחלקות האשפוזיות הקיימות נמצאות במרכז הרפואי שיבא (תל השומר), בית החולים הדסה הר הצופים והבית החולים הצרפתי.'
                  }
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-primary font-heebo">
                  {language === 'en' ? 'Hospital Services' : 'שירותים בבתי חולים'}
                </h4>
                <p>
                  {language === 'en'
                    ? 'The availability and quality of palliative services in Israel\'s general hospitals remain uneven:'
                    : 'מצב השירותים הפליאטיביים בבתי החולים הכלליים אינו אחיד:'
                  }
                </p>
                <ul className="space-y-2 mr-4 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{language === 'en' ? '2 hospitals have dedicated inpatient hospice units.' : 'שני בתי חולים יש להם הוספיס אשפוזי ייעודי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{language === 'en' ? '3 hospitals run oncology departments that integrate palliative care.' : 'שלושה בתי חולים מפעילים מחלקות אונקולוגיות משולבות עם טיפול פליאטיבי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{language === 'en' ? '10 hospitals have developed palliative consultation services in recent years, though only 2 employ certified palliative specialists.' : '10 בתי חולים נוספים פיתחו שירות ייעוץ פליאטיבי בשנים האחרונות, כאשר רק בשניים מהם התקן מאויש על ידי רופא מומחה'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{language === 'en' ? '6 hospitals are attempting to apply a palliative approach without designated staffing or structure.' : '6 בתי חולים מנסים ליישם גישה פליאטיבית אך ללא תקן ייעודי'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{language === 'en' ? '4 hospitals currently have no palliative services at all.' : '4 בתי חולים אין עדיין כל התייחסות לנושא'}</span>
                  </li>
                </ul>
                <p className="text-xs">
                  {language === 'en'
                    ? 'In geriatric medical centers, the situation is somewhat better — in four centers, palliative care principles are integrated into routine treatment.'
                    : 'במרכזים רפואיים גריאטריים המצב טוב יותר יחסית, כאשר בארבעה מרכזים עקרונות הטיפול הפליאטיבי משולבים בטיפול השוטף.'
                  }
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-primary font-heebo">
                  {language === 'en' ? 'Scope of Need and Patient Data' : 'היקף הצורך והמטופלים'}
                </h4>
                <p>
                  {language === 'en'
                    ? 'The gap between existing services and national need is critical:'
                    : 'המחסור בשירותים פליאטיביים חמור ביותר כאשר בוחנים את היקף הצורך המשוער:'
                  }
                </p>
                <ul className="space-y-2 mr-4 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {language === 'en' 
                        ? 'Less than 10% of patients who require palliative care actually receive it.'
                        : 'פחות מ-10% מהחולים הזקוקים לטיפול פליאטיבי מקבלים אותו בפועל'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'A Soroka Medical Center study found that 14.9% of all internal-medicine inpatients required palliative care.'
                        : 'מחקר שנערך בבית החולים סורוקה מצא כי 14.9% מכלל המאושפזים במחלקות פנימיות זקוקים לטיפול פליאטיבי'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Of these, only 3.5% received organized palliative support upon discharge.'
                        : 'מתוך מטופלים אלו, רק 3.5% אורגן עבורם טיפול פליאטיבי בעת השחרור'
                      }
                    </span>
                  </li>
                </ul>
                <p className="text-xs mt-2">
                  {language === 'en'
                    ? 'Among cancer patients, the core group eligible for palliative care:'
                    : 'בקרב חולי סרטן, שהם הקבוצה המרכזית המקבלת טיפול פליאטיבי:'
                  }
                </p>
                <ul className="space-y-2 mr-4 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'From 2020–2024, Israel diagnosed 30,000–33,000 new cancer cases annually.'
                        : 'בשנים 2020-2024 אובחנו בישראל כ-30,000-33,000 חולי סרטן חדשים מדי שנה'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Each year, around 11,000–12,000 Israelis die from cancer.'
                        : 'כ-11,000-12,000 ישראלים נפטרים מסרטן מדי שנה'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Between 1998–2018, 209,158 patients died of cancer — 69.1% in hospitals and 30.8% outside hospitals, with a 1% annual increase in out-of-hospital deaths.'
                        : 'בין השנים 1998-2018 נפטרו 209,158 חולים מסרטן, כאשר 69.1% נפטרו בבית חולים ו-30.8% מחוץ לבית חולים (עלייה של 1% בשנה במוות מחוץ לבתי חולים)'
                      }
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-primary font-heebo">
                  {language === 'en' ? 'Regional Disparities' : 'פערים אזוריים משמעותיים'}
                </h4>
                <p className="text-xs">
                  {language === 'en'
                    ? 'Access to palliative care varies sharply by region:'
                    : 'קיימים פערים גיאוגרפיים ניכרים בזמינות הטיפול הפליאטיבי:'
                  }
                </p>
                <ul className="space-y-2 mr-4 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>{language === 'en' ? 'Southern Israel (Negev)' : 'אזור הדרום'}</strong>{' - '}
                      {language === 'en'
                        ? 'The highest rate of out-of-hospital deaths (42% in 2018), due to a strong local home hospice policy.'
                        : 'השיעור הגבוה ביותר של מוות מחוץ לבית חולים (42% ב-2018), בזכות מדיניות ייחודית של הוספיס בית באזור'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>{language === 'en' ? 'Jerusalem' : 'ירושלים'}</strong>{' - '}
                      {language === 'en'
                        ? 'The lowest rate (22%), reflecting very limited community palliative services.'
                        : 'השיעור הנמוך ביותר (22%), עקב זמינות מוגבלת של שירותים פליאטיביים בקהילה'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>
                      <strong>{language === 'en' ? 'Haifa and the North' : 'חיפה והצפון'}</strong>{' - '}
                      {language === 'en'
                        ? 'Relatively good access and service availability.'
                        : 'זמינות טובה יחסית של שירותים'
                      }
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-base text-primary font-heebo">
                  {language === 'en' ? 'Barriers and Limitations' : 'חסמים והגבלות'}
                </h4>
                <p className="text-xs">
                  {language === 'en'
                    ? 'The shortage in palliative care stems from several structural and systemic factors:'
                    : 'המחסור בטיפול פליאטיבי נובע ממספר גורמים מרכזיים:'
                  }
                </p>
                <ul className="space-y-2 mr-4 text-xs">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'No dedicated government funding for palliative care positions or infrastructure.'
                        : 'העדר תקציב ממשלתי ייעודי לתקנים פליאטיביים'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Severe shortage of trained physicians and nurses specializing in the field.'
                        : 'מחסור חמור ברופאים ואחיות מומחים בתחום'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Low public and professional awareness of palliative principles.'
                        : 'חוסר מודעות של הצוות הרפואי והציבור הרחב'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Lack of clear national guidelines for service structure and referrals.'
                        : 'היעדר הנחיות ברורות לגבי מבנה השירות והפניות'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Legal complexities surrounding Israel\'s "Dying Patient Law."'
                        : 'קשיים משפטיים הקשורים לחוק החולה הנוטה למות'
                      }
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-1">•</span>
                    <span>
                      {language === 'en'
                        ? 'Unstable funding of home hospice units, which depend heavily on philanthropy and private donations.'
                        : 'מימון לא יציב של יחידות הוספיס בית, המתבסס על תרומות ומענקים פילנתרופיים'
                      }
                    </span>
                  </li>
                </ul>
                <p className="text-xs mt-2 bg-amber-50 p-3 rounded-lg border border-amber-200">
                  {language === 'en'
                    ? 'Although the National Health Insurance Law (1995) and the Ministry of Health directives (2009) mandate the provision of palliative services, implementation remains slow and unequal. The average stay in inpatient hospice care is only 16.2 days, indicating that many patients are referred to palliative services too late in the course of their illness.'
                    : 'על אף שחוק בריאות המדינה מ-1995 והוראות משרד הבריאות מ-2009 מחייבים מתן שירותים פליאטיביים, ההטמעה בפועל איטית ובלתי שוויונית. משך האשפוז הממוצע במסגרות הוספיס אשפוזי עומד על 16.2 יום בלבד, מה שמעיד על כך שרבים מהמטופלים מופנים לשירותים אלה בשלב מאוחר מדי של המחלה.'
                  }
                </p>
                {language === 'en' && (
                  <p className="text-xs mt-3 bg-primary/5 p-3 rounded-lg border border-primary/20 font-semibold">
                    In summary, Israel's palliative care system is underdeveloped, underfunded, and unevenly distributed, leaving the majority of patients without adequate support. This reality underscores the urgent need for organizations like the Walk of Life Foundation, which provide nationwide, holistic, and compassionate care where the public system cannot yet reach.
                  </p>
                )}
              </div>

            </CardContent>
          </Card>

        </div>
      </section>

      {/* Dimensions List */}
      <section className="container pb-12">
        <div className="max-w-3xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-8" dir={language === 'en' ? 'ltr' : 'rtl'}>
            <h2 className="text-2xl md:text-3xl font-bold font-heebo text-foreground mb-3">
              {language === 'en' 
                ? '7 Holistic Dimensions of Palliative Care' 
                : '7 ממדים הוליסטיים של טיפול פליאטיבי'}
            </h2>
            <p className="text-muted-foreground font-assistant text-base md:text-lg max-w-2xl mx-auto">
              {language === 'en'
                ? 'Palliative care is based on a holistic approach that honors the person in all their dimensions. Here are the 7 core dimensions on which the care is built:'
                : 'הטיפול הפליאטיבי מתבסס על גישה הוליסטית המכבדת את האדם בכל ממדיו. להלן 7 הממדים המרכזיים שעליהם מושתת הטיפול:'}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {dimensions.map((dimension) => (
              <Link 
                key={dimension.id} 
                to={dimension.path}
                className="group"
              >
                <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${dimension.borderClass} ${dimension.bgClass} hover:shadow-md hover:scale-[1.02] transition-all duration-200`}>
                  <span className="text-xl flex-shrink-0">{dimension.emoji}</span>
                    <div className="flex-1 min-w-0">
                    <span className="font-heebo font-semibold text-foreground group-hover:text-primary transition-colors">
                      {language === 'en' ? dimension.title.en : dimension.title.he}
                    </span>
                    <span className="hidden sm:inline text-muted-foreground font-assistant text-sm mx-2">—</span>
                    <span className="hidden sm:inline text-muted-foreground font-assistant text-sm">
                      {language === 'en' ? dimension.description.en : dimension.description.he}
                    </span>
                  </div>
                  {language === 'en' ? (
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                  ) : (
                    <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:-translate-x-1 transition-all flex-shrink-0" />
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="container pb-16">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card className="border-2 shadow-lg">
            <CardHeader className="bg-secondary/5">
              <CardTitle className="text-2xl font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {t.palliativeCarePage.whenNeededTitle}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant text-lg space-y-4" dir={language === 'en' ? 'ltr' : 'rtl'}>
              <p>
                {t.palliativeCarePage.whenNeededText.split(t.palliativeCarePage.whenNeededTextStrong)[0]}
                <strong>{t.palliativeCarePage.whenNeededTextStrong}</strong>
                {t.palliativeCarePage.whenNeededText.split(t.palliativeCarePage.whenNeededTextStrong)[1]}
              </p>
              <p className="font-semibold text-secondary">
                {t.palliativeCarePage.purposeText}
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-primary/5">
                <CardTitle className="font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {t.palliativeCarePage.corePrinciplesTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 font-assistant" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{t.palliativeCarePage.corePrinciple1}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{t.palliativeCarePage.corePrinciple2}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{t.palliativeCarePage.corePrinciple3}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{t.palliativeCarePage.corePrinciple4}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{t.palliativeCarePage.corePrinciple5}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-secondary/5">
                <CardTitle className="font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {t.palliativeCarePage.careTeamTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 font-assistant" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <p className="mb-4">
                  {t.palliativeCarePage.careTeamIntro}
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t.palliativeCarePage.careTeamMember1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t.palliativeCarePage.careTeamMember2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t.palliativeCarePage.careTeamMember3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t.palliativeCarePage.careTeamMember4}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{t.palliativeCarePage.careTeamMember5}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* News Ticker */}
      <NewsTicker />
    </div>
  );
}