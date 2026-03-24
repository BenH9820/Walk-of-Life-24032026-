import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Compass, Ambulance, Star, Heart, BookOpen, Users, Phone, ArrowRight, ArrowLeft, X } from 'lucide-react';

const content = {
  he: {
    trigger: 'מה אני צריך/ה?',
    title: 'מצאו את השירות המתאים לכם',
    subtitle: 'ענו על שאלה אחת ונכוון אתכם',
    question: 'מה אתם מחפשים?',
    options: [
      { icon: Ambulance, label: 'הסעה רפואית / אמבולנס', desc: 'הסעה למטופל סופני', path: '/services' },
      { icon: Star, label: 'הגשמת משאלה', desc: 'משאלה אחרונה למטופל', path: '/my-wish' },
      { icon: Heart, label: 'ליווי רגשי ותמיכה', desc: 'ליווי למטופל ולמשפחה', path: '/services' },
      { icon: BookOpen, label: 'מידע על טיפול פליאטיבי', desc: 'זכויות, מידע רפואי ומשפטי', path: '/palliative-care' },
      { icon: Users, label: 'אני רוצה להתנדב', desc: 'הצטרפות לצוות המתנדבים', path: '/volunteers' },
      { icon: Phone, label: 'לדבר עם מישהו', desc: 'יצירת קשר ישיר', path: '/contact' },
    ],
  },
  en: {
    trigger: 'What do I need?',
    title: 'Find the Right Service for You',
    subtitle: 'Answer one question and we\'ll guide you',
    question: 'What are you looking for?',
    options: [
      { icon: Ambulance, label: 'Medical Transport / Ambulance', desc: 'Transport for terminally ill patients', path: '/services' },
      { icon: Star, label: 'Wish Fulfillment', desc: 'A last wish for a patient', path: '/my-wish' },
      { icon: Heart, label: 'Emotional Support', desc: 'Accompaniment for patient & family', path: '/services' },
      { icon: BookOpen, label: 'Palliative Care Info', desc: 'Rights, medical & legal information', path: '/palliative-care' },
      { icon: Users, label: 'I Want to Volunteer', desc: 'Join our volunteer team', path: '/volunteers' },
      { icon: Phone, label: 'Talk to Someone', desc: 'Direct contact', path: '/contact' },
    ],
  },
  ru: {
    trigger: 'Что мне нужно?',
    title: 'Найдите подходящую услугу',
    subtitle: 'Ответьте на один вопрос, и мы направим вас',
    question: 'Что вы ищете?',
    options: [
      { icon: Ambulance, label: 'Медицинский транспорт', desc: 'Перевозка пациентов', path: '/services' },
      { icon: Star, label: 'Исполнение желания', desc: 'Последнее желание пациента', path: '/my-wish' },
      { icon: Heart, label: 'Эмоциональная поддержка', desc: 'Сопровождение пациента и семьи', path: '/services' },
      { icon: BookOpen, label: 'Информация о паллиативной помощи', desc: 'Права, медицинская и юридическая информация', path: '/palliative-care' },
      { icon: Users, label: 'Хочу стать волонтёром', desc: 'Присоединяйтесь к команде', path: '/volunteers' },
      { icon: Phone, label: 'Поговорить с кем-то', desc: 'Прямой контакт', path: '/contact' },
    ],
  },
  ar: {
    trigger: 'ماذا أحتاج؟',
    title: 'ابحث عن الخدمة المناسبة لك',
    subtitle: 'أجب على سؤال واحد وسنوجهك',
    question: 'ماذا تبحث عنه؟',
    options: [
      { icon: Ambulance, label: 'نقل طبي / إسعاف', desc: 'نقل المرضى', path: '/services' },
      { icon: Star, label: 'تحقيق أمنية', desc: 'أمنية أخيرة للمريض', path: '/my-wish' },
      { icon: Heart, label: 'دعم عاطفي', desc: 'مرافقة المريض والعائلة', path: '/services' },
      { icon: BookOpen, label: 'معلومات عن الرعاية التلطيفية', desc: 'الحقوق والمعلومات الطبية والقانونية', path: '/palliative-care' },
      { icon: Users, label: 'أريد التطوع', desc: 'انضم إلى فريق المتطوعين', path: '/volunteers' },
      { icon: Phone, label: 'التحدث مع شخص ما', desc: 'اتصال مباشر', path: '/contact' },
    ],
  },
  fr: {
    trigger: 'De quoi ai-je besoin?',
    title: 'Trouvez le bon service',
    subtitle: 'Répondez à une question et nous vous guiderons',
    question: 'Que recherchez-vous?',
    options: [
      { icon: Ambulance, label: 'Transport médical / Ambulance', desc: 'Transport pour patients', path: '/services' },
      { icon: Star, label: 'Réalisation de souhait', desc: 'Un dernier souhait pour un patient', path: '/my-wish' },
      { icon: Heart, label: 'Soutien émotionnel', desc: 'Accompagnement patient & famille', path: '/services' },
      { icon: BookOpen, label: 'Info soins palliatifs', desc: 'Droits, informations médicales et juridiques', path: '/palliative-care' },
      { icon: Users, label: 'Je veux être bénévole', desc: 'Rejoignez notre équipe', path: '/volunteers' },
      { icon: Phone, label: 'Parler à quelqu\'un', desc: 'Contact direct', path: '/contact' },
    ],
  },
};

export default function PatientJourneyWizard() {
  const { language, dir } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const text = content[language as keyof typeof content] || content.he;
  const isRtl = dir === 'rtl';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          variant="outline"
          className="gap-2 font-bold text-base sm:text-lg px-6 py-5 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full shadow-md transition-all hover:scale-105"
        >
          <Compass className="h-5 w-5" />
          {text.trigger}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg sm:max-w-xl" dir={dir}>
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            {text.title}
          </DialogTitle>
          <p className="text-sm text-muted-foreground text-center">{text.subtitle}</p>
        </DialogHeader>
        <div className="grid gap-3 mt-4">
          {text.options.map((opt, i) => {
            const Icon = opt.icon;
            return (
              <button
                key={i}
                onClick={() => {
                  setOpen(false);
                  navigate(opt.path);
                }}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-start group"
              >
                <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm sm:text-base">{opt.label}</p>
                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                </div>
                <Arrow className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
