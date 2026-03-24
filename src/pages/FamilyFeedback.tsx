import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Star, Heart, Globe, ChevronRight, ChevronLeft, User, Phone, Mail } from "lucide-react";
import logoMain from "@/assets/logo-main.png";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FeedbackLanguage = 'he' | 'en' | 'ru' | 'ar';
type SupportStatus = 'active' | 'bereaved' | '';

interface Survey {
  id: string;
  status: string;
  event_id: string;
  patient_id: string;
}

const translations = {
  he: {
    dir: 'rtl' as const,
    selectLanguage: 'בחר שפה',
    title: 'שאלון משוב למשפחה',
    activeIntro: 'תודה שבחרתם בעמותת משעול החיים ללוות אתכם ואת יקירכם. המשוב שלכם חשוב לנו מאוד ויעזור לנו להמשיך לתמוך במשפחות נוספות.',
    bereavedIntro: 'מלב אל לב – תודה שבחרתם לשתף אותנו. אנו מעריכים את הזמן שאתם מקדישים, במיוחד בתקופה כה קשה. המשוב שלכם יעזור לנו להמשיך ללוות משפחות אחרות.',
    contactInfoTitle: 'פרטי קשר',
    contactInfoSubtitle: 'נשמח לדעת מי פונה אלינו (אופציונלי)',
    contactName: 'שם מלא',
    contactNamePlaceholder: 'הזינו את שמכם המלא',
    contactPhone: 'טלפון',
    contactPhonePlaceholder: '050-1234567',
    contactEmail: 'דואר אלקטרוני',
    contactEmailPlaceholder: 'your@email.com',
    statusQuestion: 'היכן אתם נמצאים כעת במסע?',
    activeSupport: 'בליווי פעיל',
    afterLoss: 'לאחר האובדן',
    experienceQuestion: 'איך הייתם מתארים את החוויה הכוללת שלכם עם העמותה?',
    experiencePlaceholder: 'נשמח לשמוע על החוויה שלכם...',
    ratingTitle: 'דרגו את השירות שקיבלתם',
    rating1: 'תחושת ליווי ותמיכה',
    rating2: 'רגישות והקשבה של הצוות',
    rating3: 'התאמה לצרכים שלכם',
    meaningfulQuestion: 'האם היה אדם או רגע מיוחד שהשאיר רושם?',
    meaningfulPlaceholder: 'אם תרצו, ספרו לנו...',
    improvementActiveQuestion: 'האם יש משהו שנוכל לעשות טוב יותר?',
    improvementBereavedQuestion: 'במבט לאחור – האם יש משהו שהיינו יכולים לעשות אחרת?',
    improvementPlaceholder: 'כל הערה תעזור לנו להשתפר...',
    consentTitle: 'שימוש במשוב',
    consentAnonymous: 'מעוניין/ת שהמשוב יישאר אנונימי לחלוטין',
    consentQuote: 'מאשר/ת שימוש בציטוט אנונימי לצרכים פנימיים',
    consentInternal: 'מאשר/ת שימוש פנימי בלבד לצוות העמותה',
    skip: 'דלג',
    submit: 'שלח משוב',
    submitting: 'שולח...',
    thankYouTitle: 'תודה מכל הלב',
    thankYouMessage: 'המשוב שלכם מסייע לנו להמשיך ולתת כבוד לחיים. אנו מעריכים את הזמן שהקדשתם ומאחלים לכם שלווה וכוח.',
    donationCta: 'רוצים לעזור לנו להמשיך ללוות משפחות?',
    donationButton: 'לתרומה לעמותה',
    loading: 'טוען...',
    invalidLink: 'קישור לא תקין',
    alreadyCompleted: 'שאלון זה כבר הושלם',
    errorLoading: 'שגיאה בטעינת השאלון',
    errorSubmitting: 'שגיאה בשליחת השאלון',
    requiredField: 'שדה חובה',
    selectStatus: 'אנא בחרו את המצב שלכם',
  },
  en: {
    dir: 'ltr' as const,
    selectLanguage: 'Select Language',
    title: 'Family Feedback Form',
    activeIntro: 'Thank you for choosing Walk of Life Foundation to accompany you and your loved one. Your feedback is very important to us and will help us continue supporting other families.',
    bereavedIntro: 'From heart to heart – thank you for sharing with us. We appreciate the time you are taking, especially during such a difficult period. Your feedback will help us continue to accompany other families.',
    contactInfoTitle: 'Contact Information',
    contactInfoSubtitle: 'We would love to know who is reaching out (optional)',
    contactName: 'Full Name',
    contactNamePlaceholder: 'Enter your full name',
    contactPhone: 'Phone',
    contactPhonePlaceholder: '050-1234567',
    contactEmail: 'Email',
    contactEmailPlaceholder: 'your@email.com',
    statusQuestion: 'Where are you currently in your journey?',
    activeSupport: 'In active support',
    afterLoss: 'After loss',
    experienceQuestion: 'How would you describe your overall experience with the foundation?',
    experiencePlaceholder: 'We would love to hear about your experience...',
    ratingTitle: 'Rate the service you received',
    rating1: 'Sense of support and accompaniment',
    rating2: 'Team sensitivity and attentiveness',
    rating3: 'Adaptation to your needs',
    meaningfulQuestion: 'Was there a person or moment that left a special impression?',
    meaningfulPlaceholder: 'If you would like, tell us...',
    improvementActiveQuestion: 'Is there something we could do better?',
    improvementBereavedQuestion: 'Looking back – is there something we could have done differently?',
    improvementPlaceholder: 'Any comment will help us improve...',
    consentTitle: 'Feedback Usage',
    consentAnonymous: 'I would like my feedback to remain completely anonymous',
    consentQuote: 'I authorize use of an anonymous quote for internal purposes',
    consentInternal: 'I authorize internal use only by the foundation team',
    skip: 'Skip',
    submit: 'Submit Feedback',
    submitting: 'Submitting...',
    thankYouTitle: 'Thank You From the Heart',
    thankYouMessage: 'Your feedback helps us continue giving dignity to life. We appreciate the time you dedicated and wish you peace and strength.',
    donationCta: 'Want to help us continue supporting families?',
    donationButton: 'Donate to the Foundation',
    loading: 'Loading...',
    invalidLink: 'Invalid link',
    alreadyCompleted: 'This survey has already been completed',
    errorLoading: 'Error loading survey',
    errorSubmitting: 'Error submitting survey',
    requiredField: 'Required field',
    selectStatus: 'Please select your status',
  },
  ru: {
    dir: 'ltr' as const,
    selectLanguage: 'Выберите язык',
    title: 'Анкета обратной связи для семьи',
    activeIntro: 'Благодарим вас за то, что выбрали фонд "Тропа жизни" для сопровождения вас и вашего близкого. Ваш отзыв очень важен для нас и поможет нам продолжать поддерживать другие семьи.',
    bereavedIntro: 'От сердца к сердцу – спасибо, что делитесь с нами. Мы ценим время, которое вы уделяете, особенно в такой трудный период. Ваш отзыв поможет нам продолжать сопровождать другие семьи.',
    contactInfoTitle: 'Контактная информация',
    contactInfoSubtitle: 'Мы будем рады узнать, кто обращается к нам (необязательно)',
    contactName: 'Полное имя',
    contactNamePlaceholder: 'Введите ваше полное имя',
    contactPhone: 'Телефон',
    contactPhonePlaceholder: '050-1234567',
    contactEmail: 'Электронная почта',
    contactEmailPlaceholder: 'your@email.com',
    statusQuestion: 'Где вы сейчас находитесь в своём пути?',
    activeSupport: 'На активном сопровождении',
    afterLoss: 'После утраты',
    experienceQuestion: 'Как бы вы описали ваш общий опыт работы с фондом?',
    experiencePlaceholder: 'Мы будем рады услышать о вашем опыте...',
    ratingTitle: 'Оцените полученную услугу',
    rating1: 'Чувство поддержки и сопровождения',
    rating2: 'Чуткость и внимательность команды',
    rating3: 'Адаптация к вашим потребностям',
    meaningfulQuestion: 'Был ли человек или момент, который произвёл особое впечатление?',
    meaningfulPlaceholder: 'Если хотите, расскажите нам...',
    improvementActiveQuestion: 'Есть ли что-то, что мы могли бы сделать лучше?',
    improvementBereavedQuestion: 'Оглядываясь назад – есть ли что-то, что мы могли бы сделать иначе?',
    improvementPlaceholder: 'Любой комментарий поможет нам улучшиться...',
    consentTitle: 'Использование отзыва',
    consentAnonymous: 'Я хочу, чтобы мой отзыв оставался полностью анонимным',
    consentQuote: 'Я разрешаю использование анонимной цитаты для внутренних целей',
    consentInternal: 'Я разрешаю использование только для команды фонда',
    skip: 'Пропустить',
    submit: 'Отправить отзыв',
    submitting: 'Отправка...',
    thankYouTitle: 'Благодарим от всего сердца',
    thankYouMessage: 'Ваш отзыв помогает нам продолжать отдавать дань уважения жизни. Мы ценим время, которое вы посвятили, и желаем вам мира и сил.',
    donationCta: 'Хотите помочь нам продолжать поддерживать семьи?',
    donationButton: 'Пожертвовать фонду',
    loading: 'Загрузка...',
    invalidLink: 'Недействительная ссылка',
    alreadyCompleted: 'Этот опрос уже завершён',
    errorLoading: 'Ошибка загрузки опроса',
    errorSubmitting: 'Ошибка отправки опроса',
    requiredField: 'Обязательное поле',
    selectStatus: 'Пожалуйста, выберите ваш статус',
  },
  ar: {
    dir: 'rtl' as const,
    selectLanguage: 'اختر اللغة',
    title: 'استبيان ملاحظات العائلة',
    activeIntro: 'شكرًا لاختياركم مؤسسة مسار الحياة لمرافقتكم ومرافقة أحبائكم. ملاحظاتكم مهمة جدًا لنا وستساعدنا على الاستمرار في دعم عائلات أخرى.',
    bereavedIntro: 'من القلب إلى القلب – شكرًا لمشاركتنا. نقدر الوقت الذي تخصصونه، خاصة في هذه الفترة الصعبة. ملاحظاتكم ستساعدنا على الاستمرار في مرافقة عائلات أخرى.',
    contactInfoTitle: 'معلومات الاتصال',
    contactInfoSubtitle: 'نود معرفة من يتواصل معنا (اختياري)',
    contactName: 'الاسم الكامل',
    contactNamePlaceholder: 'أدخل اسمك الكامل',
    contactPhone: 'الهاتف',
    contactPhonePlaceholder: '050-1234567',
    contactEmail: 'البريد الإلكتروني',
    contactEmailPlaceholder: 'your@email.com',
    statusQuestion: 'أين أنتم الآن في رحلتكم؟',
    activeSupport: 'في المرافقة الفعالة',
    afterLoss: 'بعد الفقدان',
    experienceQuestion: 'كيف تصفون تجربتكم الشاملة مع المؤسسة؟',
    experiencePlaceholder: 'نود أن نسمع عن تجربتكم...',
    ratingTitle: 'قيّموا الخدمة التي تلقيتموها',
    rating1: 'الشعور بالدعم والمرافقة',
    rating2: 'حساسية وانتباه الفريق',
    rating3: 'التكيف مع احتياجاتكم',
    meaningfulQuestion: 'هل كان هناك شخص أو لحظة تركت انطباعًا خاصًا؟',
    meaningfulPlaceholder: 'إذا أردتم، أخبرونا...',
    improvementActiveQuestion: 'هل هناك شيء يمكننا القيام به بشكل أفضل؟',
    improvementBereavedQuestion: 'بالنظر إلى الوراء – هل هناك شيء كان بإمكاننا فعله بشكل مختلف؟',
    improvementPlaceholder: 'أي تعليق سيساعدنا على التحسن...',
    consentTitle: 'استخدام الملاحظات',
    consentAnonymous: 'أرغب في أن تبقى ملاحظاتي مجهولة تمامًا',
    consentQuote: 'أسمح باستخدام اقتباس مجهول للأغراض الداخلية',
    consentInternal: 'أسمح بالاستخدام الداخلي فقط من قبل فريق المؤسسة',
    skip: 'تخطي',
    submit: 'إرسال الملاحظات',
    submitting: 'جارٍ الإرسال...',
    thankYouTitle: 'شكرًا من القلب',
    thankYouMessage: 'ملاحظاتكم تساعدنا على الاستمرار في إعطاء الكرامة للحياة. نقدر الوقت الذي خصصتموه ونتمنى لكم السلام والقوة.',
    donationCta: 'هل تريدون مساعدتنا في الاستمرار بدعم العائلات؟',
    donationButton: 'تبرع للمؤسسة',
    loading: 'جارٍ التحميل...',
    invalidLink: 'رابط غير صالح',
    alreadyCompleted: 'تم إكمال هذا الاستبيان بالفعل',
    errorLoading: 'خطأ في تحميل الاستبيان',
    errorSubmitting: 'خطأ في إرسال الاستبيان',
    requiredField: 'حقل مطلوب',
    selectStatus: 'الرجاء اختيار حالتك',
  },
};

const languageNames: Record<FeedbackLanguage, string> = {
  he: 'עברית',
  en: 'English',
  ru: 'Русский',
  ar: 'العربية',
};

const FamilyFeedback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [language, setLanguage] = useState<FeedbackLanguage>('he');
  const [loading, setLoading] = useState(!!token);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [survey, setSurvey] = useState<Survey | null>(null);
  
  const [supportStatus, setSupportStatus] = useState<SupportStatus>('');
  const [experience, setExperience] = useState('');
  const [ratings, setRatings] = useState({ support: 0, sensitivity: 0, adaptation: 0 });
  const [meaningfulMoment, setMeaningfulMoment] = useState('');
  const [improvement, setImprovement] = useState('');
  const [consent, setConsent] = useState<'anonymous' | 'quote' | 'internal'>('anonymous');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const t = translations[language];

  useEffect(() => {
    if (token) {
      loadSurvey();
    } else {
      setLoading(false);
    }
  }, [token]);

  const loadSurvey = async () => {
    try {
      const { data, error } = await supabase
        .from("family_feedback_surveys")
        .select("*")
        .eq("access_token", token)
        .single();

      if (error) throw error;

      if (data.status === "completed") {
        toast.info(t.alreadyCompleted);
        navigate("/");
        return;
      }

      setSurvey(data);
    } catch (error: any) {
      console.error("Error loading survey:", error);
      toast.error(t.errorLoading);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!supportStatus) {
      toast.error(t.selectStatus);
      return;
    }

    setSubmitting(true);

    try {
      const feedbackData = {
        overall_satisfaction: Math.round((ratings.support + ratings.sensitivity + ratings.adaptation) / 3),
        service_quality: ratings.sensitivity,
        needs_match: ratings.adaptation,
        staff_professionalism: ratings.support,
        what_went_well: experience,
        what_could_improve: improvement,
        additional_comments: meaningfulMoment,
        contact_name: contactName || null,
        contact_phone: contactPhone || null,
        contact_email: contactEmail || null,
        status: "completed",
        completed_at: new Date().toISOString(),
      };

      if (token && survey) {
        const { error } = await supabase
          .from("family_feedback_surveys")
          .update(feedbackData)
          .eq("access_token", token);

        if (error) throw error;
      } else {
        // For standalone submissions without token
        const { error } = await supabase
          .from("family_feedback_surveys")
          .insert({
            ...feedbackData,
            event_id: crypto.randomUUID(),
            patient_id: crypto.randomUUID(),
            access_token: crypto.randomUUID(),
          });

        if (error) throw error;
      }

      setSubmitted(true);
      toast.success(t.thankYouTitle);
    } catch (error: any) {
      console.error("Error submitting survey:", error);
      toast.error(t.errorSubmitting);
    } finally {
      setSubmitting(false);
    }
  };

  const StarRating = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
        >
          <Star
            className={`w-7 h-7 sm:w-8 sm:h-8 ${
              star <= value ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t.loading}</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4" dir={t.dir}>
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8 pb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-primary fill-primary/20" />
            </div>
            <h2 className="text-2xl font-semibold mb-4">{t.thankYouTitle}</h2>
            <p className="text-muted-foreground leading-relaxed">{t.thankYouMessage}</p>
            
            {/* Donation CTA */}
            <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
              <p className="text-sm text-muted-foreground mb-3">{t.donationCta}</p>
              <Button 
                onClick={() => window.open("https://wol.org.il/donate", "_blank")}
                className="bg-primary hover:bg-primary/90"
              >
                <Heart className="w-4 h-4 ml-2 fill-current" />
                {t.donationButton}
              </Button>
            </div>

            <Button 
              onClick={() => navigate("/")} 
              variant="outline" 
              className="mt-4"
            >
              {language === 'he' || language === 'ar' ? (
                <>
                  <ChevronRight className="w-4 h-4 ml-2" />
                  {language === 'he' ? 'חזרה לאתר' : 'العودة إلى الموقع'}
                </>
              ) : (
                <>
                  {language === 'en' ? 'Back to Site' : 'Вернуться на сайт'}
                  <ChevronLeft className="w-4 h-4 mr-2" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-6 px-4" dir={t.dir}>
      <div className="container max-w-xl mx-auto">
        {/* Language Selector */}
        <div className="flex justify-center mb-6">
          <Select value={language} onValueChange={(v) => setLanguage(v as FeedbackLanguage)}>
            <SelectTrigger className="w-48 bg-background">
              <Globe className="w-4 h-4 opacity-50" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(languageNames) as FeedbackLanguage[]).map((lang) => (
                <SelectItem key={lang} value={lang}>
                  {languageNames[lang]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            <img 
              src={logoMain} 
              alt="עמותת משעול החיים" 
              className="h-16 w-auto mx-auto mb-4"
            />
            <CardTitle className="text-xl sm:text-2xl">{t.title}</CardTitle>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Status Question - Mandatory */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  {t.statusQuestion} <span className="text-destructive">*</span>
                </Label>
                <RadioGroup
                  value={supportStatus}
                  onValueChange={(v) => setSupportStatus(v as SupportStatus)}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="active" id="active" />
                    <Label htmlFor="active" className="cursor-pointer flex-1">{t.activeSupport}</Label>
                  </div>
                  <div className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="bereaved" id="bereaved" />
                    <Label htmlFor="bereaved" className="cursor-pointer flex-1">{t.afterLoss}</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Conditional Intro Text */}
              {supportStatus && (
                <CardDescription className="text-sm leading-relaxed p-4 bg-primary/5 rounded-lg border border-primary/10">
                  {supportStatus === 'active' ? t.activeIntro : t.bereavedIntro}
                </CardDescription>
              )}

              {/* Contact Information - Optional */}
              <div className="space-y-4 p-4 bg-muted/20 rounded-lg border border-border">
                <div>
                  <Label className="text-base font-medium block">{t.contactInfoTitle}</Label>
                  <p className="text-sm text-muted-foreground mt-1">{t.contactInfoSubtitle}</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactName" className="text-sm flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {t.contactName}
                    </Label>
                    <Input
                      id="contactName"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.contactNamePlaceholder}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone" className="text-sm flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {t.contactPhone}
                    </Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder={t.contactPhonePlaceholder}
                      dir="ltr"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contactEmail" className="text-sm flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {t.contactEmail}
                  </Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder={t.contactEmailPlaceholder}
                    dir="ltr"
                  />
                </div>
              </div>

              {/* Experience Question - Optional */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="experience" className="text-base font-medium">{t.experienceQuestion}</Label>
                  <span className="text-xs text-muted-foreground">{t.skip}</span>
                </div>
                <Textarea
                  id="experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder={t.experiencePlaceholder}
                  rows={3}
                  className="resize-none"
                />
              </div>

              {/* Rating Block */}
              <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                <Label className="text-base font-medium block mb-3">{t.ratingTitle}</Label>
                
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-sm text-muted-foreground">{t.rating1}</span>
                    <StarRating value={ratings.support} onChange={(v) => setRatings({ ...ratings, support: v })} />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-sm text-muted-foreground">{t.rating2}</span>
                    <StarRating value={ratings.sensitivity} onChange={(v) => setRatings({ ...ratings, sensitivity: v })} />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-sm text-muted-foreground">{t.rating3}</span>
                    <StarRating value={ratings.adaptation} onChange={(v) => setRatings({ ...ratings, adaptation: v })} />
                  </div>
                </div>
              </div>

              {/* Meaningful Moment - Optional */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="meaningful" className="text-base font-medium">{t.meaningfulQuestion}</Label>
                  <span className="text-xs text-muted-foreground">{t.skip}</span>
                </div>
                <Textarea
                  id="meaningful"
                  value={meaningfulMoment}
                  onChange={(e) => setMeaningfulMoment(e.target.value)}
                  placeholder={t.meaningfulPlaceholder}
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Improvement Question - Conditional Wording */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="improvement" className="text-base font-medium">
                    {supportStatus === 'bereaved' ? t.improvementBereavedQuestion : t.improvementActiveQuestion}
                  </Label>
                  <span className="text-xs text-muted-foreground">{t.skip}</span>
                </div>
                <Textarea
                  id="improvement"
                  value={improvement}
                  onChange={(e) => setImprovement(e.target.value)}
                  placeholder={t.improvementPlaceholder}
                  rows={2}
                  className="resize-none"
                />
              </div>

              {/* Consent Options */}
              <div className="space-y-3 p-4 bg-muted/20 rounded-lg border border-border">
                <Label className="text-base font-medium block">{t.consentTitle}</Label>
                <RadioGroup
                  value={consent}
                  onValueChange={(v) => setConsent(v as typeof consent)}
                  className="space-y-2"
                >
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="anonymous" id="anonymous" className="mt-1" />
                    <Label htmlFor="anonymous" className="cursor-pointer text-sm leading-relaxed">{t.consentAnonymous}</Label>
                  </div>
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="quote" id="quote" className="mt-1" />
                    <Label htmlFor="quote" className="cursor-pointer text-sm leading-relaxed">{t.consentQuote}</Label>
                  </div>
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <RadioGroupItem value="internal" id="internal" className="mt-1" />
                    <Label htmlFor="internal" className="cursor-pointer text-sm leading-relaxed">{t.consentInternal}</Label>
                  </div>
                </RadioGroup>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base" 
                disabled={submitting || !supportStatus}
              >
                {submitting ? t.submitting : t.submit}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FamilyFeedback;
