import { useState } from 'react';
import { Heart, CreditCard, Calendar, Building2, Check, Copy, FileText, Phone } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import logoDonate from '@/assets/logo-donate.png';
import logoDonateEn from '@/assets/logo-donate-en.png';
import israelGivesLogo from '@/assets/israel-gives-logo.png';
import jgiveLogo from '@/assets/jgive-logo.png';
import visaLogo from '@/assets/visa-logo.png';
import mastercardLogo from '@/assets/mastercard-logo.png';
import amexLogo from '@/assets/amex-logo.png';
import dinersLogo from '@/assets/diners-logo.png';
import paypalLogo from '@/assets/paypal-logo.png';
import bitLogo from '@/assets/bit-logo.jpg';
import payboxLogo from '@/assets/paybox-logo.png';
import pefLogo from '@/assets/pef-logo.png';

export default function Donate() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [amount, setAmount] = useState<string>('');
  const [frequency, setFrequency] = useState<'once' | 'monthly' | 'yearly'>('once');
  const [copiedIban, setCopiedIban] = useState(false);

  const content = {
    he: {
      title: 'תרמו למשעול החיים',
      subtitle: 'עזרו לנו להעניק תקווה, כבוד ואנושיות לחולים הסופניים ובני משפחותיהם',
      description: 'כל תרומה שלכם משנה חיים. יחד נלווה, נתמוך, ונממש משאלות אחרונות ברגעים המשמעותיים ביותר.',
      taxInfo: 'לעמותה אישור לעניין תרומות לפי סעיף 46 לפקודת מס הכנסה. התרומות לעמותה יקנו לתורם זיכוי מהמס שהוא חייב בו לפי האמור בסעיף זה.',
      impact: 'ההשפעה שלכם',
      impactText: 'כל 100 ₪ מאפשרים לנו ללוות משפחה נוספת. כל תרומה מועברת למטרות ליווי ועזרה למטופלים ומשפחתם',
      impactDesc: 'מאות משפחות בישראל יקבלו מאיתנו סיוע, תמיכה וליווי בזכות תרומותיכם.',
      donationForm: 'טופס תרומה',
      amount: 'סכום התרומה',
      customAmount: 'סכום אחר',
      frequency: 'תדירות',
      once: 'חד-פעמי',
      monthly: 'חודשי קבוע',
      yearly: 'שנתי - פרויקט יעודי',
      dedicatedProject: 'תרומה לפרויקט יעודי נבחר',
      personalDetails: 'פרטים אישיים (לא חובה)',
      fullName: 'שם מלא',
      email: 'אימייל',
      phone: 'טלפון',
      dedication: 'הקדשה אישית (לא חובה)',
      dedicationPlaceholder: 'אני תורם לזכר / לכבוד / לרפואה של...',
      donateViaIsraelToremet: 'תרמו דרך ישראל תורמת',
      alternativePayment: 'אופציות נוספות לתרומה',
      bankTransfer: 'העברה בנקאית',
      bankDetails: 'פרטי חשבון העמותה',
      bankName: 'בנק לאומי',
      branch: 'סניף 865',
      account: 'חשבון 01471431',
      iban: 'IBAN: IL360108650000001471451',
      swift: 'SWIFT: LUMIILIT865',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'העתק IBAN',
      copied: 'הועתק!',
      bit: 'תשלום דרך Bit',
      phonePayment: 'תרומה בטלפון',
      phoneNumber: 'ישראל: 051-558-5368',
      callNow: 'התקשרו עכשיו',
      taxDeductible: 'כל התרומות מוכרות לצרכי מס לפי סעיף 46 א׳ לפקודת מס הכנסה',
      pefInfo: 'אם אתם שולחים צ\'ק או העברה בנקאית, תרמו דרך: P.E.F ISRAEL ENDOWMENT FUNDS, INC. - 501(c)(3) - ארגון פטור ממס לחלוטין',
      pefButton: 'תרמו דרך P.E.F',
      pefInstructions: 'הוראות',
      contactDetails: 'פרטי התקשרות',
      registrationNumber: 'ח.פ. 580767721',
      secureConnection: 'חיבור מאובטח',
      thankYouTitle: 'תודה על התמיכה שלכם!',
      thankYouMessage: 'כל תרומה עוזרת לנו להעניק כבוד, חמלה ותקווה למשפחות ברגעים המאתגרים ביותר שלהן. הנדיבות שלכם עושה הבדל אמיתי.',
    },
    en: {
      title: 'Donate to Walk of Life Foundation',
      subtitle: 'Help us provide hope, dignity, and humanity to adult (18 and up) terminally ill patients and their families',
      description: 'Every donation makes a difference. Together we accompany, support, and fulfill last wishes in the most meaningful moments.',
      taxInfo: 'The organization has approval regarding donations according to Section 46 of the Income Tax Ordinance. Donations to the organization will grant the donor a tax credit from the tax they owe according to this section.',
      impact: 'Your Impact',
      impactText: 'Every ₪100 allows us to support another family',
      impactDesc: 'Not enough families in Israel have already received assistance, support, and guidance thanks to your donations.',
      donationForm: 'Donation Form',
      amount: 'Donation Amount',
      customAmount: 'Custom Amount',
      frequency: 'Frequency',
      once: 'One-Time',
      monthly: 'Monthly Recurring',
      yearly: 'Annual - Dedicated Project',
      dedicatedProject: 'Donation for Selected Dedicated Project',
      personalDetails: 'Personal Details (Optional)',
      fullName: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      dedication: 'Personal Dedication (Optional)',
      dedicationPlaceholder: 'I donate in memory of / in honor of / for the recovery of...',
      donateViaIsraelToremet: 'SUPPORT THE WALK OF LIFE FOUNDATION FROM ANYWHERE IN THE WORLD.\nTHROUGH ISRAELGIVES, YOUR DONATION IS TAX-DEDUCTIBLE IN MORE THAN 30 COUNTRIES.',
      alternativePayment: 'Alternative Payment Options',
      bankTransfer: 'Bank Transfer',
      bankDetails: 'Organization Account Details',
      bankName: 'Bank Leumi',
      branch: 'Branch 865',
      account: 'Account 01471431',
      iban: 'IBAN: IL360108650000001471451',
      swift: 'SWIFT: LUMIILIT865',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Copy IBAN',
      copied: 'Copied!',
      bit: 'Pay via Bit',
      phonePayment: 'Donate by Phone',
      phoneNumber: 'Israel: +972-51-558-5368',
      callNow: 'Call Now',
      taxDeductible: 'All donations are tax-deductible under Section 46(a)',
      pefInfo: 'IF YOU SEND CHECK OR WIRE TRANSFER, DONATE THROUGH: P.E.F ISRAEL ENDOWMENT FUNDS, INC. - 501(c)(3) - Fully Tax Exempt Organization',
      pefButton: 'Donate Through P.E.F',
      pefInstructions: 'Instructions',
      contactDetails: 'Contact Information',
      registrationNumber: 'Registration: 580767721',
      secureConnection: 'Secure Connection',
      thankYouTitle: 'Thank You for Your Support!',
      thankYouMessage: 'Every donation helps us provide dignity, compassion, and hope to families in their most challenging moments. Your generosity makes a real difference.',
    },
    ru: {
      title: 'Пожертвовать в Walk of Life Foundation',
      subtitle: 'Помогите нам дарить надежду, достоинство и человечность неизлечимо больным пациентам и их семьям',
      description: 'Каждое пожертвование имеет значение. Вместе мы сопровождаем, поддерживаем и исполняем последние желания в самые значимые моменты.',
      taxInfo: 'Организация имеет разрешение на принятие пожертвований в соответствии со статьей 46 Постановления о подоходном налоге. Пожертвования организации предоставят донору налоговый кредит от налога, который он должен в соответствии с этим разделом.',
      impact: 'Ваше влияние',
      impactText: 'Каждые ₪100 позволяют нам поддержать еще одну семью',
      impactDesc: 'Сотни семей в Израиле получили помощь, поддержку и сопровождение благодаря вашим пожертвованиям.',
      donationForm: 'Форма пожертвования',
      amount: 'Сумма пожертвования',
      customAmount: 'Другая сумма',
      frequency: 'Частота',
      once: 'Разовое',
      monthly: 'Ежемесячное',
      yearly: 'Годовое - специальный проект',
      dedicatedProject: 'Пожертвование на выбранный проект',
      personalDetails: 'Личные данные (необязательно)',
      fullName: 'Полное имя',
      email: 'Электронная почта',
      phone: 'Телефон',
      dedication: 'Личное посвящение (необязательно)',
      dedicationPlaceholder: 'Я жертвую в память о / в честь / для выздоровления...',
      donateViaIsraelToremet: 'Пожертвовать через Israel Gives',
      alternativePayment: 'Альтернативные способы оплаты',
      bankTransfer: 'Банковский перевод',
      bankDetails: 'Банковские реквизиты организации',
      bankName: 'Bank Leumi',
      branch: 'Филиал 865',
      account: 'Счет 01471431',
      iban: 'IBAN: IL360108650000001471451',
      swift: 'SWIFT: LUMIILIT865',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Копировать IBAN',
      copied: 'Скопировано!',
      bit: 'Оплата через Bit',
      phonePayment: 'Пожертвование по телефону',
      phoneNumber: 'Израиль: +972-51-558-5368',
      callNow: 'Позвонить сейчас',
      taxDeductible: 'Все пожертвования не облагаются налогом в соответствии со статьей 46(а)',
      pefInfo: 'ЕСЛИ ВЫ ОТПРАВЛЯЕТЕ ЧЕК ИЛИ БАНКОВСКИЙ ПЕРЕВОД, ЖЕРТВУЙТЕ ЧЕРЕЗ: P.E.F ISRAEL ENDOWMENT FUNDS, INC. - 501(c)(3) - Полностью освобождённая от налогов организация',
      pefButton: 'Пожертвовать через P.E.F',
      pefInstructions: 'Инструкции',
      contactDetails: 'Контактная информация',
      registrationNumber: 'Регистрация: 580767721',
      secureConnection: 'Безопасное соединение',
      thankYouTitle: 'Спасибо за вашу поддержку!',
      thankYouMessage: 'Каждое пожертвование помогает нам обеспечивать достоинство, сострадание и надежду семьям в их самые трудные моменты. Ваша щедрость действительно имеет значение.',
    },
    ar: {
      title: 'تبرع لمؤسسة Walk of Life',
      subtitle: 'ساعدنا في تقديم الأمل والكرامة والإنسانية للمرضى المصابين بأمراض مستعصية وعائلاتهم',
      description: 'كل تبرع يحدث فرقاً. معاً نرافق، ندعم، ونحقق الأمنيات الأخيرة في أهم اللحظات.',
      taxInfo: 'لدى الجمعية موافقة على التبرعات وفقاً للمادة 46 من قانون ضريبة الدخل. التبرعات للجمعية ستمنح المتبرع خصماً ضريبياً من الضريبة المستحقة عليه وفقاً لهذه المادة.',
      impact: 'تأثيركم',
      impactText: 'كل 100 ₪ تسمح لنا بدعم عائلة أخرى',
      impactDesc: 'مئات العائلات في إسرائيل تلقت المساعدة والدعم والمرافقة بفضل تبرعاتكم.',
      donationForm: 'نموذج التبرع',
      amount: 'مبلغ التبرع',
      customAmount: 'مبلغ آخر',
      frequency: 'التكرار',
      once: 'مرة واحدة',
      monthly: 'شهري',
      yearly: 'سنوي - مشروع مخصص',
      dedicatedProject: 'تبرع لمشروع مختار',
      personalDetails: 'التفاصيل الشخصية (اختياري)',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      dedication: 'إهداء شخصي (اختياري)',
      dedicationPlaceholder: 'أتبرع في ذكرى / تكريماً لـ / لشفاء...',
      donateViaIsraelToremet: 'تبرع عبر Israel Gives',
      alternativePayment: 'خيارات دفع بديلة',
      bankTransfer: 'تحويل بنكي',
      bankDetails: 'تفاصيل الحساب البنكي للجمعية',
      bankName: 'بنك لئومي',
      branch: 'فرع 865',
      account: 'حساب 01471431',
      iban: 'IBAN: IL360108650000001471451',
      swift: 'SWIFT: LUMIILIT865',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'نسخ IBAN',
      copied: 'تم النسخ!',
      bit: 'الدفع عبر Bit',
      phonePayment: 'التبرع عبر الهاتف',
      phoneNumber: 'إسرائيل: 5368-558-51-972+',
      callNow: 'اتصل الآن',
      taxDeductible: 'جميع التبرعات معفاة من الضرائب وفقاً للمادة 46(أ)',
      pefInfo: 'إذا كنت ترسل شيكًا أو حوالة بنكية، تبرع من خلال: P.E.F ISRAEL ENDOWMENT FUNDS, INC. - 501(c)(3) - منظمة معفاة من الضرائب بالكامل',
      pefButton: 'تبرع عبر P.E.F',
      pefInstructions: 'تعليمات',
      contactDetails: 'معلومات الاتصال',
      registrationNumber: 'التسجيل: 580767721',
      secureConnection: 'اتصال آمن',
      thankYouTitle: 'شكراً لدعمكم!',
      thankYouMessage: 'كل تبرع يساعدنا في تقديم الكرامة والرحمة والأمل للعائلات في أصعب لحظاتهم. كرمكم يحدث فرقاً حقيقياً.',
    },
    fr: {
      title: 'Faire un don à Walk of Life Foundation',
      subtitle: 'Aidez-nous à apporter espoir, dignité et humanité aux patients en phase terminale et à leurs familles',
      description: 'Chaque don fait la différence. Ensemble, nous accompagnons, soutenons et réalisons les derniers souhaits dans les moments les plus significatifs.',
      taxInfo: 'L\'organisation dispose d\'une approbation concernant les dons conformément à l\'article 46 de l\'ordonnance sur l\'impôt sur le revenu. Les dons à l\'organisation accorderont au donateur un crédit d\'impôt sur l\'impôt qu\'il doit conformément à cet article.',
      impact: 'Votre impact',
      impactText: 'Chaque ₪100 nous permet de soutenir une autre famille',
      impactDesc: 'Des centaines de familles en Israël ont reçu aide, soutien et accompagnement grâce à vos dons.',
      donationForm: 'Formulaire de don',
      amount: 'Montant du don',
      customAmount: 'Autre montant',
      frequency: 'Fréquence',
      once: 'Ponctuel',
      monthly: 'Mensuel',
      yearly: 'Annuel - projet dédié',
      dedicatedProject: 'Don pour un projet sélectionné',
      personalDetails: 'Coordonnées personnelles (facultatif)',
      fullName: 'Nom complet',
      email: 'E-mail',
      phone: 'Téléphone',
      dedication: 'Dédicace personnelle (facultatif)',
      dedicationPlaceholder: 'Je donne en mémoire de / en l\'honneur de / pour la guérison de...',
      donateViaIsraelToremet: 'Donner via Israel Gives',
      alternativePayment: 'Options de paiement alternatives',
      bankTransfer: 'Virement bancaire',
      bankDetails: 'Coordonnées bancaires de l\'organisation',
      bankName: 'Bank Leumi',
      branch: 'Agence 865',
      account: 'Compte 01471431',
      iban: 'IBAN: IL360108650000001471451',
      swift: 'SWIFT: LUMIILIT865',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Copier l\'IBAN',
      copied: 'Copié!',
      bit: 'Paiement via Bit',
      phonePayment: 'Don par téléphone',
      phoneNumber: 'Israël: +972-51-558-5368',
      callNow: 'Appeler maintenant',
      taxDeductible: 'Tous les dons sont déductibles d\'impôts selon l\'article 46(a)',
      pefInfo: 'SI VOUS ENVOYEZ UN CHÈQUE OU UN VIREMENT BANCAIRE, FAITES UN DON VIA: P.E.F ISRAEL ENDOWMENT FUNDS, INC. - 501(c)(3) - Organisation entièrement exonérée d\'impôts',
      pefButton: 'Faire un don via P.E.F',
      pefInstructions: 'Instructions',
      contactDetails: 'Coordonnées',
      registrationNumber: 'Enregistrement: 580767721',
      secureConnection: 'Connexion sécurisée',
      thankYouTitle: 'Merci pour votre soutien!',
      thankYouMessage: 'Chaque don nous aide à apporter dignité, compassion et espoir aux familles dans leurs moments les plus difficiles. Votre générosité fait une vraie différence.',
    },
  };

  const text = content[language as 'he' | 'en' | 'ru' | 'ar' | 'fr'] || content.he;

  const quickAmounts = [100, 180, 360, 720, 1000, 5000, 10000];

  const copyToClipboard = async (textToCopy: string) => {
    try {
      // Try modern Clipboard API first
      await navigator.clipboard.writeText(textToCopy);
    } catch (err) {
      // Fallback for iOS Safari
      const textArea = document.createElement('textarea');
      textArea.value = textToCopy;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
      } catch (execError) {
        console.error('Fallback copy failed:', execError);
      }
      document.body.removeChild(textArea);
    }
    setCopiedIban(true);
    toast({
      title: text.copied,
      duration: 2000,
    });
    setTimeout(() => setCopiedIban(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20" dir={language === 'he' ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/10 via-background to-primary/5 py-4 sm:py-6 md:py-8">
        <div className="container px-3 sm:px-4 md:px-6">

          {/* Impact Banner */}
          <Card className="max-w-4xl mx-auto bg-primary/10 border-primary/20 animate-scale-in">
            <CardContent className="text-center px-4 sm:px-6 py-3 sm:py-4">
              <div className="flex items-center gap-2 justify-center mb-1">
                <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">{text.impact}</h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg font-bold text-primary text-center">{text.impactText}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="container px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {/* Donation Form - Left Column */}
        <Card className="animate-scale-in shadow-lg h-fit">
            <CardHeader className="bg-primary/10 p-4 sm:p-6">
            <CardTitle className="text-xl sm:text-2xl md:text-3xl text-start">{text.donationForm}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4 sm:pt-6 px-4 sm:px-6 space-y-6 sm:space-y-8">
            {/* Amount Selection */}
            <div>
              <Label className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 block text-start">{text.amount}</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-3 sm:mb-4">
                {quickAmounts.map((quickAmount) => (
                  <div key={quickAmount} className="flex flex-col gap-1">
                    <Button
                      variant={amount === quickAmount.toString() ? 'default' : 'outline'}
                      className="h-14 text-lg font-semibold"
                      onClick={() => setAmount(quickAmount.toString())}
                    >
                      ₪{quickAmount.toLocaleString()}
                    </Button>
                    {quickAmount === 10000 && (
                      <p className="text-xs text-center text-muted-foreground font-medium">
                        {text.dedicatedProject}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div>
                <Label htmlFor="custom-amount" className="text-sm text-muted-foreground mb-2 block text-start">
                  {text.customAmount}
                </Label>
                <Input
                  id="custom-amount"
                  type="number"
                  placeholder="₪"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-14 text-lg"
                />
              </div>
            </div>

            {/* Frequency */}
            <div>
              <Label className="text-lg font-semibold mb-4 block text-start">{text.frequency}</Label>
              <RadioGroup value={frequency} onValueChange={(v) => setFrequency(v as 'once' | 'monthly' | 'yearly')}>
                <div className="grid grid-cols-3 gap-4">
                  <Card className={`cursor-pointer transition-all ${frequency === 'once' ? 'border-primary bg-primary/5' : ''}`}>
                    <CardContent className="flex items-center gap-3 p-4">
                      <RadioGroupItem value="once" id="once" />
                      <Label htmlFor="once" className="cursor-pointer flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        {text.once}
                      </Label>
                    </CardContent>
                  </Card>
                  <Card className={`cursor-pointer transition-all ${frequency === 'monthly' ? 'border-primary bg-primary/5' : ''}`}>
                    <CardContent className="flex items-center gap-3 p-4">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly" className="cursor-pointer flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        {text.monthly}
                      </Label>
                    </CardContent>
                  </Card>
                  <Card className={`cursor-pointer transition-all ${frequency === 'yearly' ? 'border-primary bg-primary/5' : ''}`}>
                    <CardContent className="flex flex-col items-start gap-2 p-4">
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="yearly" id="yearly" />
                        <Label htmlFor="yearly" className="cursor-pointer flex items-center gap-2">
                          <Heart className="h-5 w-5" />
                          <span className="text-sm font-semibold">{text.yearly}</span>
                        </Label>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {frequency === 'yearly' && (
                  <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm font-semibold text-primary flex items-center gap-2 mb-2 text-start">
                      <Heart className="h-4 w-4" />
                      {text.dedicatedProject}
                    </p>
                    <p className="text-xs text-muted-foreground text-start">
                      {language === 'he' 
                        ? 'תרומה שנתית מיועדת לתמיכה בפרויקט ייעודי נבחר מתוך רשימת הפרויקטים שלנו. נציגינו ייצרו עמכם קשר לבחירת הפרויקט.'
                        : 'Annual donation designated for a selected dedicated project from our project list. Our representatives will contact you to choose the project.'}
                    </p>
                  </div>
                )}
              </RadioGroup>
            </div>

            {/* Personal Details */}
            <div>
              <Label className="text-lg font-semibold mb-4 block text-start">{text.personalDetails}</Label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullname" className="text-sm mb-2 block text-start">{text.fullName}</Label>
                  <Input id="fullname" placeholder={text.fullName} />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm mb-2 block text-start">{text.email}</Label>
                  <Input id="email" type="email" placeholder={text.email} />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="phone" className="text-sm mb-2 block text-start">{text.phone}</Label>
                  <Input id="phone" type="tel" placeholder={text.phone} />
                </div>
              </div>
            </div>

            {/* Dedication */}
            <div>
              <Label htmlFor="dedication" className="text-lg font-semibold mb-2 block text-start">{text.dedication}</Label>
              <Textarea
                id="dedication"
                placeholder={text.dedicationPlaceholder}
                className="min-h-[100px]"
              />
            </div>

            {/* Primary Donation Button */}
            <div className="pt-4">
              <div className="flex items-center justify-center gap-3 flex-wrap mb-4">
                <img src={bitLogo} alt="Bit" className="h-8 w-auto rounded" />
                <img src={paypalLogo} alt="PayPal" className="h-8 w-auto" />
                <img src={israelGivesLogo} alt="ישראל תורמת" className="h-28 w-auto" />
                <img src={visaLogo} alt="Visa" className="h-6 w-auto" />
                <img src={mastercardLogo} alt="MasterCard" className="h-6 w-auto" />
                <img src={amexLogo} alt="American Express" className="h-6 w-auto" />
                <img src={dinersLogo} alt="Diners Club" className="h-6 w-auto" />
              </div>
              <p className="text-sm text-muted-foreground text-center italic mb-4">
                {language === 'he' 
                  ? 'לאחר כניסה לאתר, יש לבחור במטבע'
                  : 'After entering the site, please select currency'}
              </p>
              <Button
                asChild
                size="lg"
                className="w-full h-auto py-4 text-sm font-semibold bg-primary/10 hover:bg-primary/20 text-foreground shadow-lg"
              >
                <a
                  href="https://secured.israelgives.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721&currency=1&freq=1&step=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center flex flex-col gap-2"
                >
                   <span>Join us from anywhere in the World</span>
                   <span className="font-bold text-primary-foreground">
                     Through ISRAELGIVES your donation is tax-deductible
                   </span>
                </a>
              </Button>
              <p className="text-sm text-muted-foreground text-center font-medium mt-3">
                {language === 'he' 
                  ? 'תרומה דרך מערכת ISRAEL GIVES בישראל ובארה"ב, קנדה, אנגליה ואוסטרליה התרומה מוכרת על פי חוק המדינות עצמן. התרומה מוכרת על ידי רשות המס לפי סעיף 46א.'
                  : 'Donations through ISRAEL GIVES in Israel, USA, Canada, England and Australia are tax-deductible according to local laws.'}
              </p>
            </div>

          </CardContent>
        </Card>

        {/* Alternative Payment Options - Right Column */}
        <div>
          <Card className="hover-lift">
            <CardHeader className="bg-primary/10 p-4 sm:p-6">
              <CardTitle className="text-xl sm:text-2xl md:text-3xl text-start">{text.alternativePayment}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 md:p-8 space-y-8">
              
              {/* JGIVE Section - Hebrew Only */}
              {language === 'he' && (
                <div className="pb-8 border-b border-border">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="flex items-center justify-center">
                      <img src={jgiveLogo} alt="JGIVE" className="h-28 w-auto" />
                    </div>
                    <Button
                      asChild
                      size="lg"
                      className="w-full h-auto py-4 text-lg font-semibold bg-primary/10 hover:bg-primary/20 text-foreground shadow-lg"
                    >
                      <a
                        href="https://www.jgive.com/new/he/ils/collect/donation-targets/159487/amount"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        תרמו דרך JGIVE
                      </a>
                    </Button>
                    <p className="text-sm text-muted-foreground text-center font-medium">
                      תרומה דרך מערכת JGIVE — התרומה מוכרת על ידי רשות המס לפי סעיף 46א.
                    </p>
                  </div>
                </div>
              )}

              {/* PEF Section */}
              <div className="pb-8 border-b border-border">
                <div className="flex justify-center mb-4">
                  <img 
                    src={pefLogo} 
                    alt="P.E.F Israel Endowment Funds" 
                    className="h-16 md:h-20 object-contain"
                  />
                </div>
                <p className="text-center font-semibold text-blue-800 dark:text-blue-200 mb-4">
                  {text.pefInfo}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    asChild
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <a
                      href="https://pefisrael.org/charity/walk-of-life/?doing_wp_cron=1724914653.5684039592742919921875"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text.pefButton}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    <a
                      href="https://pefisrael.org/faq/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {text.pefInstructions}
                    </a>
                  </Button>
                </div>
              </div>

              {/* Phone Payment Section */}
              <div className="pb-8 border-b border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                  <h3 className="text-xl font-bold">{text.phonePayment}</h3>
                </div>
                <p className="text-muted-foreground mb-4 font-bold text-lg">{text.phoneNumber}</p>
                <Button variant="outline" asChild>
                  <a href="tel:+972515585368">
                    {text.callNow}
                  </a>
                </Button>
              </div>

              {/* Check Payment Section */}
              <div className="pb-8 border-b border-border">
                <div className="flex items-center gap-3 mb-4">
                  <FileText className="h-8 w-8 text-primary" />
                  <h3 className="text-xl font-bold">
                    {language === 'he' ? 'תרומה בצ\'ק' : 'Donate by Check'}
                  </h3>
                </div>
                <p className="text-muted-foreground mb-2">
                  {language === 'he' 
                    ? 'שלחו צ\'ק לפקודת:'
                    : 'Send check payable to:'}
                </p>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
                  <p className="font-semibold text-lg">
                    {language === 'he' ? 'עמותת משעול החיים ע.ר' : 'Walk of Life Foundation'}
                  </p>
                  <p className="text-muted-foreground">
                    {language === 'he' ? 'רחוב דרך הבשמים 5, גני תקווה 5581898' : '5 Derech HaBsamim St., Ganei Tikva 5581898, Israel'}
                  </p>
                </div>
              </div>

              {/* Bank Transfer Section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="text-xl font-bold">{text.bankTransfer}</h3>
                    <p className="text-sm text-muted-foreground">{text.bankDetails}</p>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-6 space-y-3">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="text-start">
                      <p className="text-sm text-muted-foreground">{text.bankName}</p>
                      <p className="font-semibold">Bank Leumi (10)</p>
                    </div>
                    <div className="text-start">
                      <p className="text-sm text-muted-foreground">{text.branch}</p>
                      <p className="font-semibold">865</p>
                    </div>
                    <div className="text-start">
                      <p className="text-sm text-muted-foreground">{text.account}</p>
                      <p className="font-semibold">01471431</p>
                    </div>
                    <div className="text-start">
                      <p className="text-sm text-muted-foreground">{text.accountName}</p>
                      <p className="font-semibold text-sm">Walk of Life Foundation</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-start">
                        <p className="text-sm text-muted-foreground mb-1">IBAN</p>
                        <p className="font-mono font-bold text-lg">IL360108650000001471451</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard('IL360108650000001471451')}
                        className="gap-2"
                      >
                        {copiedIban ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copiedIban ? text.copied : text.copyIban}
                      </Button>
                    </div>
                    <div className="text-start">
                      <p className="text-sm text-muted-foreground mb-1">SWIFT</p>
                      <p className="font-mono font-bold text-lg">LUMIILIT865</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bit Payment Section */}
              <div className="pt-8 border-t border-border">
                <div className="flex items-center gap-3 mb-4">
                  <img src={bitLogo} alt="Bit" className="h-10 w-auto rounded" />
                  <div>
                    <h3 className="text-xl font-bold">
                      {language === 'he' ? 'תרומה ב-Bit' : 'Donate via Bit'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'he' ? 'ישירות לעמותה' : 'Directly to the foundation'}
                    </p>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-6 text-center space-y-3">
                  <p className="font-mono font-bold text-2xl tracking-wider">051-558-5368</p>
                  <Button
                    asChild
                    className="w-full bg-[#3BD45E] hover:bg-[#2fb84e] text-white font-bold"
                  >
                    <a href="https://www.bitpay.co.il/app/me/sendMoney?phone=0515585368" target="_blank" rel="noopener noreferrer">
                      <img src={bitLogo} alt="Bit" className="h-5 w-auto rounded mr-2" />
                      {language === 'he' ? 'שלחו תרומה ב-Bit' : 'Send donation via Bit'}
                    </a>
                  </Button>
                </div>
              </div>

              {/* PayBox Payment Section */}
              <div className="pt-8 border-t border-border">
                <div className="flex items-center gap-3 mb-4">
                  <img src={payboxLogo} alt="PayBox" className="h-10 w-auto" />
                  <div>
                    <h3 className="text-xl font-bold">
                      {language === 'he' ? 'תרומה ב-PayBox' : 'Donate via PayBox'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {language === 'he' ? 'לחשבון העמותה' : 'To the foundation account'}
                    </p>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-lg p-6 text-center space-y-3">
                  <p className="text-muted-foreground text-sm">
                    {language === 'he' ? 'חשבון PayBox:' : 'PayBox Account:'}
                  </p>
                  <p className="font-mono font-bold text-2xl tracking-wider">865-01471431</p>
                  <Button
                    asChild
                    className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white font-bold"
                  >
                    <a href="https://payboxapp.page.link/iKsc1nXs7gVxmGBr7" target="_blank" rel="noopener noreferrer">
                      {language === 'he' ? 'שלחו תרומה ב-PayBox' : 'Send donation via PayBox'}
                    </a>
                  </Button>
                </div>
              </div>

            </CardContent>
          </Card>
        </div>
        </div>{/* end grid */}

        {/* Thank You Section */}
        <Card className="max-w-md mx-auto mt-8 sm:mt-10 md:mt-12 bg-gradient-to-br from-purple-50 to-cyan-50 dark:from-purple-950/30 dark:to-cyan-950/30 border border-purple-200 dark:border-purple-800">
          <CardContent className="py-4 px-5">
            <div className="text-center space-y-2" dir={language === 'he' ? 'rtl' : 'ltr'}>
              <div className="flex justify-center">
                <Heart className="h-8 w-8 text-red-500 fill-red-500 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                {text.thankYouTitle}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                {text.thankYouMessage}
              </p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
