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
    title: 'רפואי',
    emoji: '🩺',
    icon: Stethoscope,
    description: 'גוף ונוחות – הקלה על כאב ותסמינים פיזיים',
    color: 'sage',
    bgClass: 'bg-sage-50 hover:bg-sage-100',
    borderClass: 'border-sage-200',
    iconClass: 'bg-sage-600 text-white',
    path: '/palliative-care/medical',
  },
  {
    id: 'emotional',
    title: 'רגשי',
    emoji: '💬',
    icon: Heart,
    description: 'לב והקשבה – תמיכה רגשית ונפשית',
    color: 'lavender',
    bgClass: 'bg-lavender-50 hover:bg-lavender-100',
    borderClass: 'border-lavender-200',
    iconClass: 'bg-lavender-600 text-white',
    path: '/palliative-care/emotional',
  },
  {
    id: 'spiritual',
    title: 'רוחני',
    emoji: '🕊️',
    icon: Sparkles,
    description: 'משמעות ושלווה פנימית – חיפוש אחר תכלית',
    color: 'gold',
    bgClass: 'bg-gold-50 hover:bg-gold-100',
    borderClass: 'border-gold-200',
    iconClass: 'bg-gold-600 text-white',
    path: '/palliative-care/spiritual',
  },
  {
    id: 'family',
    title: 'משפחה ומטפלים',
    emoji: '👨‍👩‍👧',
    icon: Users,
    description: 'יחד במסע – תמיכה למשפחה ולמטפלים',
    color: 'blue',
    bgClass: 'bg-blue-50 hover:bg-blue-100',
    borderClass: 'border-blue-200',
    iconClass: 'bg-blue-600 text-white',
    path: '/palliative-care/family',
  },
  {
    id: 'legal',
    title: 'משפטי וזכויות',
    emoji: '⚖️',
    icon: Scale,
    description: 'חוק לצד האדם – זכויות, מסמכים ומשפט',
    color: 'purple',
    bgClass: 'bg-purple-50 hover:bg-purple-100',
    borderClass: 'border-purple-200',
    iconClass: 'bg-purple-600 text-white',
    path: '/palliative-care/legal',
  },
  {
    id: 'community',
    title: 'קהילתי',
    emoji: '🌍',
    icon: Globe,
    description: 'חמלה בקהילה – תמיכה חברתית ומעורבות',
    color: 'emerald',
    bgClass: 'bg-emerald-50 hover:bg-emerald-100',
    borderClass: 'border-emerald-200',
    iconClass: 'bg-emerald-600 text-white',
    path: '/palliative-care/community',
  },
  {
    id: 'cognitive',
    title: 'קוגניטיבי ותקשורת',
    emoji: '🧠',
    icon: Brain,
    description: 'דיבור ללא מילים – תקשורת כאשר השפה נעלמת',
    color: 'indigo',
    bgClass: 'bg-indigo-50 hover:bg-indigo-100',
    borderClass: 'border-indigo-200',
    iconClass: 'bg-indigo-600 text-white',
    path: '/palliative-care/cognitive',
  },
];

export default function PalliativeCare() {
  const { language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-white">
      {/* News Ticker */}
      <NewsTicker />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/gradient-bg.jpg')] opacity-5 bg-cover bg-center" />
        
        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center items-center gap-8 mb-6 flex-wrap">
              <img 
                src={mashulatHayeledLogo} 
                alt={language === 'en' ? 'Mashulat Hayeled Association' : 'עמותת משולת הילד'}
                className="h-20 w-auto object-contain"
              />
              <img 
                src={palliativeCareLogo} 
                alt={language === 'en' ? 'Palliative Care Logo' : 'לוגו טיפול פליאטיבי'}
                className="h-32 w-auto object-contain"
              />
              <a 
                href="https://www.ispm.org.il/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-transform hover:scale-105"
              >
                <img 
                  src={palliativeCareSocietyLogo} 
                  alt={language === 'en' ? 'Israeli Society for Palliative Medicine' : 'האיגוד הישראלי לרפואה פליאטיבית'}
                  className="h-24 w-auto object-contain"
                />
              </a>
            </div>
            
            <div className="inline-block px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm mb-4">
              <span className="text-primary font-semibold font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {language === 'en' ? 'Palliative Care Center' : 'מרכז הטיפול הפליאטיבי'}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gradient font-heebo leading-tight" dir={language === 'en' ? 'ltr' : 'rtl'}>
              {language === 'en' ? 'Palliative Care' : 'הטיפול הפליאטיבי'}
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-assistant font-bold leading-relaxed max-w-3xl mx-auto" dir={language === 'en' ? 'ltr' : 'rtl'}>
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
                  <div className="text-right flex-1">
                    <h3 className="font-bold text-amber-900 mb-1 font-heebo text-sm">הצהרת אחריות</h3>
                    <p className="text-amber-800 font-assistant text-xs leading-relaxed">
                      המידע המוצג באתר זה מיועד למטרות מידע כללי בלבד ואינו מהווה ייעוץ רפואי, משפטי או מקצועי. 
                      העמותה אינה נושאת באחריות לכל שימוש במידע זה. יש להתייעץ עם אנשי מקצוע מוסמכים בטרם קבלת החלטות 
                      בנושאים רפואיים, משפטיים או אחרים.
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
          <Card className="border-2 shadow-lg">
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

          <Card className="border-2 shadow-lg">
            <CardContent className="pt-6">
              <div className="bg-primary/5 p-6 rounded-xl border-2 border-primary/20" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <h3 className="text-xl font-bold text-primary mb-3 font-heebo">
                  {language === 'en' ? '7 Holistic Dimensions of Palliative Care' : '7 ממדים הוליסטיים של הטיפול הפליאטיבי'}
                </h3>
                <p className="text-sm font-assistant">
                  {language === 'en' 
                    ? 'Palliative care is based on a holistic approach that honors the person in all their dimensions. Here are the 7 core dimensions on which the care is built:'
                    : 'הטיפול הפליאטיבי מתבסס על גישה הוליסטית המכבדת את האדם בכל ממדיו. להלן 7 הממדים המרכזיים שעליהם מושתת הטיפול:'
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Dimensions Grid */}
      <section className="container pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {dimensions.map((dimension, index) => (
              <Link 
                key={dimension.id} 
                to={dimension.path}
                className="group"
              >
                <Card className={`h-full transition-all duration-300 border-2 ${dimension.borderClass} ${dimension.bgClass} hover:shadow-xl hover:-translate-y-1 animate-fade-in`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className={`p-4 rounded-2xl ${dimension.iconClass} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <dimension.icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl mb-2 font-heebo group-hover:text-primary transition-colors flex items-center gap-3">
                          <span>{dimension.emoji}</span>
                          <span>{dimension.title}</span>
                        </CardTitle>
                        <CardDescription className="text-base font-assistant leading-relaxed">
                          {dimension.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-white/50 font-assistant"
                    >
                      {language === 'en' ? 'Learn More' : 'למידע מפורט'}
                      {language === 'en' ? (
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      ) : (
                        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                      )}
                    </Button>
                  </CardContent>
                </Card>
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
                {language === 'en' ? '🌿 When Is Palliative Care Needed?' : '🌿 מתי נדרש טיפול פליאטיבי?'}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 font-assistant text-lg space-y-4" dir={language === 'en' ? 'ltr' : 'rtl'}>
              <p>
                {language === 'en' ? (
                  <>
                    Palliative care is provided at various stages of a serious illness — <strong>not only at the end of life</strong>. It can accompany the patient from the moment it becomes clear that the disease is incurable, and sometimes even alongside active medical treatment.
                  </>
                ) : (
                  <>
                    הטיפול הפליאטיבי ניתן בשלבים שונים של מחלה קשה — <strong>לא רק בסוף החיים</strong>. הוא יכול ללוות את המטופל מהרגע שבו מתברר שהמחלה אינה ניתנת לריפוי, ולעיתים גם במקביל לטיפול רפואי פעיל.
                  </>
                )}
              </p>
              <p className="font-semibold text-secondary">
                {language === 'en' 
                  ? 'Its purpose is to enable a person to live until their final day with dignity, comfort, and without unnecessary pain.'
                  : 'מטרתו לאפשר לאדם לחיות עד יומו האחרון בכבוד, בנוחות, וללא כאב מיותר.'
                }
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-primary/5">
                <CardTitle className="font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {language === 'en' ? '⚖️ Core Principles' : '⚖️ עקרונות מרכזיים'}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 font-assistant" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{language === 'en' ? 'Relief of pain and physical symptoms' : 'הקלה על כאב ותסמינים גופניים'}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{language === 'en' ? 'Emotional and psychological support for patient and family' : 'תמיכה רגשית ונפשית למטופל ומשפחה'}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{language === 'en' ? 'Preserving human dignity and the right to make decisions' : 'שמירה על כבוד האדם וזכות קבלת החלטות'}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{language === 'en' ? 'Spiritual and values-based accompaniment according to the patient\'s beliefs' : 'ליווי רוחני וערכי לפי אמונת המטופל'}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>{language === 'en' ? 'Coordinated, multidisciplinary team work' : 'עבודת צוות מתואמת ורב-מקצועית'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-secondary/5">
                <CardTitle className="font-heebo" dir={language === 'en' ? 'ltr' : 'rtl'}>
                  {language === 'en' ? '🤝 The Care Team' : '🤝 הצוות המטפל'}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 font-assistant" dir={language === 'en' ? 'ltr' : 'rtl'}>
                <p className="mb-4">
                  {language === 'en' ? 'A multidisciplinary team composed of:' : 'צוות רב-מקצועי המורכב מ:'}
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{language === 'en' ? 'Specialized physicians' : 'רופאים מומחים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{language === 'en' ? 'Certified nurses' : 'אחיות מוסמכות'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{language === 'en' ? 'Social workers' : 'עובדים סוציאליים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{language === 'en' ? 'Psychologists and spiritual counselors' : 'פסיכולוגים ויועצים רוחניים'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary mt-1">•</span>
                    <span>{language === 'en' ? 'Physiotherapists and complementary therapists' : 'פיזיותרפיסטים ומטפלים משלימים'}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}