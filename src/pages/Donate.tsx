import { useState } from 'react';
import { Heart, CreditCard, Calendar, Building2, Check, Copy, Smartphone, Phone } from 'lucide-react';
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
      impactText: 'כל 100 ₪ מאפשרים לנו ללוות משפחה נוספת',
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
      alternativePayment: 'אופציות תשלום נוספות',
      bankTransfer: 'העברה בנקאית',
      bankDetails: 'פרטי חשבון העמותה',
      bankName: 'בנק לאומי',
      branch: 'סניף 865',
      account: 'חשבון 01471431',
      iban: 'IBAN: IL91 0108 6500 0000 1471',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'העתק IBAN',
      copied: 'הועתק!',
      bit: 'תשלום דרך Bit',
      phonePayment: 'תרומה בטלפון',
      phoneNumber: 'ישראל: 051-558-5368',
      callNow: 'התקשרו עכשיו',
      taxDeductible: 'כל התרומות מוכרות לצרכי מס לפי סעיף 46 א׳ לפקודת מס הכנסה',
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
      iban: 'IBAN: IL91 0108 6500 0000 1471',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Copy IBAN',
      copied: 'Copied!',
      bit: 'Pay via Bit',
      phonePayment: 'Donate by Phone',
      phoneNumber: 'Israel: +972-51-558-5368',
      callNow: 'Call Now',
      taxDeductible: 'All donations are tax-deductible under Section 46(a)',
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
      iban: 'IBAN: IL91 0108 6500 0000 1471',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Копировать IBAN',
      copied: 'Скопировано!',
      bit: 'Оплата через Bit',
      phonePayment: 'Пожертвование по телефону',
      phoneNumber: 'Израиль: +972-51-558-5368',
      callNow: 'Позвонить сейчас',
      taxDeductible: 'Все пожертвования не облагаются налогом в соответствии со статьей 46(а)',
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
      iban: 'IBAN: IL91 0108 6500 0000 1471',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'نسخ IBAN',
      copied: 'تم النسخ!',
      bit: 'الدفع عبر Bit',
      phonePayment: 'التبرع عبر الهاتف',
      phoneNumber: 'إسرائيل: 5368-558-51-972+',
      callNow: 'اتصل الآن',
      taxDeductible: 'جميع التبرعات معفاة من الضرائب وفقاً للمادة 46(أ)',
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
      iban: 'IBAN: IL91 0108 6500 0000 1471',
      accountName: 'Walk of Life Foundation – משעול החיים',
      copyIban: 'Copier l\'IBAN',
      copied: 'Copié!',
      bit: 'Paiement via Bit',
      phonePayment: 'Don par téléphone',
      phoneNumber: 'Israël: +972-51-558-5368',
      callNow: 'Appeler maintenant',
      taxDeductible: 'Tous les dons sont déductibles d\'impôts selon l\'article 46(a)',
      contactDetails: 'Coordonnées',
      registrationNumber: 'Enregistrement: 580767721',
      secureConnection: 'Connexion sécurisée',
      thankYouTitle: 'Merci pour votre soutien!',
      thankYouMessage: 'Chaque don nous aide à apporter dignité, compassion et espoir aux familles dans leurs moments les plus difficiles. Votre générosité fait une vraie différence.',
    },
  };

  const text = content[language as 'he' | 'en' | 'ru' | 'ar' | 'fr'] || content.he;

  const quickAmounts = [100, 180, 360, 720, 1000, 5000, 10000];

  const copyToClipboard = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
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
      <div className="relative bg-gradient-to-br from-primary/10 via-background to-primary/5 py-16">
        <div className="container">
          <div className="text-center mb-8 animate-fade-in">
            <img 
              src={language === 'en' ? logoDonateEn : logoDonate} 
              alt="Walk of Life" 
              className="h-20 md:h-24 lg:h-28 mx-auto mb-2 object-contain" 
            />
            <p className="text-xs text-muted-foreground font-bold">
              {language === 'en' ? 'Registered Foundation 58-0767721' : 'ע.ר. 580767721'}
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-primary to-cyan-600 bg-clip-text text-transparent mt-4">
              {text.title}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-2 font-bold max-w-3xl mx-auto text-center">{text.subtitle}</p>
            <p className="text-sm md:text-base text-muted-foreground max-w-4xl mx-auto leading-relaxed text-center">{text.description}</p>
            <p className="text-xs md:text-sm text-muted-foreground max-w-4xl mx-auto mt-4 leading-relaxed text-center font-semibold">{text.taxInfo}</p>
          </div>

          {/* Impact Banner */}
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20 animate-scale-in">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl flex items-center gap-3 justify-center">
                <Heart className="h-8 w-8 text-primary" />
                {text.impact}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-xl md:text-2xl font-bold text-primary mb-2 text-center">{text.impactText}</p>
              <p className="text-sm text-muted-foreground text-center">{text.impactDesc}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="container py-12">
        {/* Donation Form */}
        <Card className="max-w-4xl mx-auto mb-12 animate-scale-in shadow-lg">
          <CardHeader className="bg-gradient-to-r from-primary/5 to-background">
            <CardTitle className="text-3xl text-start">{text.donationForm}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
            {/* Amount Selection */}
            <div>
              <Label className="text-lg font-semibold mb-4 block text-start">{text.amount}</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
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
              <div className="flex flex-col items-center justify-center gap-3 mb-4">
                <img src={israelGivesLogo} alt="ישראל תורמת" className="h-16 w-auto" />
                <p className="text-sm text-muted-foreground text-center italic">
                  {language === 'he' 
                    ? 'לאחר כניסה לאתר, יש לבחור במטבע'
                    : 'After entering the site, please select currency'}
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="w-full h-auto py-4 text-sm font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg"
              >
                <a
                  href="https://secured.israeltoremet.org/pay/makedonation?MakeDonation=1&AmutaGovId=580767721"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center flex flex-col gap-2"
                >
                  <span>SUPPORT THE WALK OF LIFE FOUNDATION FROM ANYWHERE IN THE WORLD.</span>
                  <span className="font-bold text-black animate-blink">
                    THROUGH ISRAELGIVES, YOUR DONATION IS TAX-DEDUCTIBLE IN MORE THAN 30 COUNTRIES.
                  </span>
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Thank You Section */}
        <Card className="max-w-4xl mx-auto mb-12 bg-gradient-to-br from-purple-50 to-cyan-50 dark:from-purple-950/30 dark:to-cyan-950/30 border-2 border-purple-200 dark:border-purple-800">
          <CardContent className="py-8">
            <div className="text-center space-y-4" dir={language === 'he' ? 'rtl' : 'ltr'}>
              <div className="flex justify-center">
                <Heart className="h-16 w-16 text-red-500 fill-red-500 animate-pulse" />
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                {text.thankYouTitle}
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {text.thankYouMessage}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Alternative Payment Options */}
        <div className="max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-center">{text.alternativePayment}</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Phone Payment */}
            <Card className="hover-lift">
              <CardHeader>
                <Phone className="h-12 w-12 text-primary mb-2" />
                <CardTitle className="font-bold text-start">{text.phonePayment}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 font-bold text-lg text-start">{text.phoneNumber}</p>
                <Button variant="outline" className="w-full" asChild>
                  <a href="tel:+972515585368">
                    {text.callNow}
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Bit Payment */}
            <Card className="hover-lift">
              <CardHeader>
                <Smartphone className="h-12 w-12 text-primary mb-2" />
                <CardTitle className="text-start">{text.bit}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2 text-start">
                  {language === 'he' 
                    ? 'העבירו תרומה דרך אפליקציית Bit למספר:'
                    : 'Transfer donation via Bit app to:'}
                </p>
                <p className="font-semibold mb-4 text-lg" dir="ltr">+972-51-558-5368</p>
                <Button variant="outline" className="w-full" asChild>
                  <a href="https://bit.li/051-558-5368" target="_blank" rel="noopener noreferrer">
                    {text.bit}
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Bank Transfer */}
            <Card className="md:col-span-2 hover-lift">
              <CardHeader>
                <Building2 className="h-12 w-12 text-primary mb-2" />
                <CardTitle className="text-start">{text.bankTransfer}</CardTitle>
                <CardDescription className="text-start">{text.bankDetails}</CardDescription>
              </CardHeader>
              <CardContent>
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
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-start">
                        <p className="text-sm text-muted-foreground mb-1">IBAN</p>
                        <p className="font-mono font-bold text-lg">IL91 0108 6500 0000 1471</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard('IL910108650000001471')}
                        className="gap-2"
                      >
                        {copiedIban ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copiedIban ? text.copied : text.copyIban}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer Section */}
        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-background">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-primary font-semibold">
                <Check className="h-5 w-5" />
                {text.secureConnection}
              </div>
              <p className="text-sm text-muted-foreground text-center">{text.taxDeductible}</p>
              <div className="pt-4 border-t space-y-2">
                <p className="font-semibold text-center">{text.contactDetails}</p>
                <p className="text-sm text-muted-foreground text-center">
                  {text.registrationNumber}
                </p>
                <p className="text-sm text-muted-foreground text-center">
                  {language === 'he' ? 'טלפון: 051-558-5368' : 'Phone: 051-558-5368'}
                </p>
                <p className="text-sm text-muted-foreground text-center">office@wol.org.il</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
