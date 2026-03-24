import { Globe, Users, Handshake, Megaphone, Mail, User, MapPin, Phone, MessageSquare, Search, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';
import logoForm from '@/assets/logo-form.png';

const ambassadorSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(6, 'Phone number is required'),
  country: z.string().min(2, 'Country is required'),
  city: z.string().min(2, 'City is required'),
  background: z.string().optional(),
  motivation: z.string().min(10, 'Please tell us about your motivation'),
});

const content = {
  en: {
    programTitle: 'International Ambassador Program',
    programSubtitle: 'Help Walk of Life Foundation grow globally',
    description: 'Walk of Life Foundation Ambassadors are trusted representatives abroad who help expand our impact by opening doors to donors, communities, and partners outside Israel. Ambassadors raise awareness of our mission, introduce the foundation to potential supporters, and help build long-term relationships that translate compassion into real resources for terminally ill adults and their families.',
    responsibilitiesTitle: 'Core Responsibilities',
    responsibilities: [
      { icon: Megaphone, text: 'Represent the foundation in your country and share our story with credibility and clarity' },
      { icon: Handshake, text: 'Connect us to potential donors, philanthropic leaders, foundations, and corporate CSR contacts' },
      { icon: Users, text: 'Create introductions, facilitate meetings, and help move relationships forward' },
      { icon: Globe, text: 'Support local awareness efforts (community talks, synagogues, events, online outreach, press opportunities)' },
      { icon: Search, text: 'Help identify fundraising opportunities (matching campaigns, grants, sponsorships, giving circles)' },
      { icon: BookOpen, text: 'Provide cultural and local-market guidance to tailor messaging and approach' },
    ],
    whoFitsTitle: 'Who This Fits',
    whoFitsText: 'People with strong networks, good communication skills, and a genuine commitment to dignity and compassion. Prior fundraising, community leadership, or business development experience is a plus — but heart and reliability matter most.',
    whatWeProvideTitle: 'What We Provide',
    whatWeProvide: [
      'Clear materials and talking points',
      'Direct access to foundation leadership',
      'A defined process for donor engagement',
      'Recognition as an official Ambassador',
    ],
    formTitle: 'Ambassador Application Form',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    country: 'Country',
    city: 'City',
    background: 'Professional Background (optional)',
    backgroundPlaceholder: 'e.g., Fundraising, Community Leadership, Business Development',
    motivation: 'Why do you want to be an ambassador?',
    motivationPlaceholder: 'Tell us about your motivation and how you can help...',
    submit: 'Apply as Ambassador',
    submitting: 'Submitting...',
    successTitle: 'Thank You!',
    successDescription: 'Your ambassador application has been received. We will be in touch soon to discuss next steps.',
  },
  fr: {
    programTitle: 'Programme Ambassadeur International',
    programSubtitle: 'Aidez la Fondation Walk of Life à se développer à l\'international',
    description: 'Les Ambassadeurs de la Fondation Walk of Life sont des représentants de confiance à l\'étranger, qui contribuent à élargir notre impact en ouvrant des portes auprès de donateurs, de communautés et de partenaires hors d\'Israël. Ils font connaître notre mission, présentent la fondation à de potentiels soutiens et aident à construire des relations durables qui se traduisent par un soutien concret pour les adultes en fin de vie et leurs familles.',
    responsibilitiesTitle: 'Responsabilités principales',
    responsibilities: [
      { icon: Megaphone, text: 'Représenter la fondation dans votre pays et partager notre histoire avec clarté et crédibilité' },
      { icon: Handshake, text: 'Mettre en relation la fondation avec des donateurs potentiels, des fondations, des leaders philanthropiques et des contacts RSE d\'entreprises' },
      { icon: Users, text: 'Réaliser des introductions, faciliter des rendez-vous et aider à faire avancer les échanges' },
      { icon: Globe, text: 'Soutenir les actions de sensibilisation locales (événements communautaires, synagogues, outreach en ligne, opportunités médias)' },
      { icon: Search, text: 'Identifier des opportunités de financement (campagnes de matching, subventions, parrainages, cercles de donateurs)' },
      { icon: BookOpen, text: 'Apporter une connaissance culturelle et du terrain pour adapter le message et l\'approche' },
    ],
    whoFitsTitle: 'Profil recherché',
    whoFitsText: 'Personnes disposant d\'un bon réseau, de solides capacités de communication et d\'un engagement sincère pour la dignité, la compassion et l\'aide pratique aux familles dans les moments les plus difficiles. Une expérience en collecte de fonds, leadership communautaire ou développement de partenariats est un plus, mais la fiabilité et le cœur comptent avant tout.',
    whatWeProvideTitle: 'Ce que nous fournissons',
    whatWeProvide: [
      'Des supports clairs et prêts à l\'emploi (one-pager, présentation, mises à jour d\'impact)',
      'Un accès direct à l\'équipe dirigeante pour coordination et suivi',
      'Un processus défini pour les introductions et le suivi des donateurs',
      'Une reconnaissance officielle en tant qu\'Ambassadeur/Ambassadrice International(e)',
    ],
    formTitle: 'Formulaire de candidature Ambassadeur',
    firstName: 'Prénom',
    lastName: 'Nom',
    email: 'E-mail',
    phone: 'Téléphone',
    country: 'Pays',
    city: 'Ville',
    background: 'Parcours professionnel (facultatif)',
    backgroundPlaceholder: 'ex. : Collecte de fonds, Leadership communautaire, Développement de partenariats',
    motivation: 'Pourquoi souhaitez-vous devenir ambassadeur/ambassadrice ?',
    motivationPlaceholder: 'Parlez-nous de votre motivation et de la manière dont vous pouvez aider...',
    submit: 'Postuler comme Ambassadeur',
    submitting: 'Envoi en cours...',
    successTitle: 'Merci !',
    successDescription: 'Votre candidature a bien été reçue. Nous vous contacterons prochainement pour discuter des prochaines étapes.',
  },
  ru: {
    programTitle: 'Программа Международных Амбассадоров',
    programSubtitle: 'Помогите фонду Walk of Life развиваться за рубежом',
    description: 'Международные амбассадоры Walk of Life — это доверенные представители фонда за пределами Израиля. Они помогают расширять наше влияние, открывая двери к донорам, общинам и партнёрам за рубежом. Амбассадоры повышают осведомлённость о нашей миссии, знакомят фонд с потенциальными благотворителями и выстраивают долгосрочные отношения, которые превращаются в реальную поддержку для взрослых неизлечимо больных людей и их семей.',
    responsibilitiesTitle: 'Основные обязанности',
    responsibilities: [
      { icon: Megaphone, text: 'Представлять фонд в своей стране и ясно, убедительно рассказывать о нашей деятельности' },
      { icon: Handshake, text: 'Налаживать связи с потенциальными донорами, фондами, лидерами филантропии и корпоративными контактами по КСО' },
      { icon: Users, text: 'Делать качественные представления, помогать организовывать встречи и продвигать диалог' },
      { icon: Globe, text: 'Поддерживать локальные инициативы по информированию (мероприятия общин, синагоги, онлайн-коммуникации, медиа-возможности)' },
      { icon: Search, text: 'Выявлять возможности для фандрайзинга (matching-кампании, гранты, спонсорство, донорские клубы)' },
      { icon: BookOpen, text: 'Давать культурный и местный контекст, чтобы правильно адаптировать подход и сообщения' },
    ],
    whoFitsTitle: 'Кому подходит',
    whoFitsText: 'Людям с хорошими контактами, сильными коммуникативными навыками и искренней приверженностью достоинству, состраданию и практической помощи семьям в самые трудные моменты. Опыт в фандрайзинге, лидерстве в общине или развитии партнёрств приветствуется, но надёжность и человеческое отношение важнее всего.',
    whatWeProvideTitle: 'Что предоставляет фонд',
    whatWeProvide: [
      'Понятные материалы и тезисы (one-pager, презентация, обновления по результатам)',
      'Прямую связь с руководством фонда для координации и последующих действий',
      'Чёткий процесс для introductions и работы с донорами',
      'Официальный статус Международного амбассадора фонда Walk of Life',
    ],
    formTitle: 'Форма заявки амбассадора',
    firstName: 'Имя',
    lastName: 'Фамилия',
    email: 'Электронная почта',
    phone: 'Телефон',
    country: 'Страна',
    city: 'Город',
    background: 'Профессиональный опыт (необязательно)',
    backgroundPlaceholder: 'напр.: Фандрайзинг, Лидерство в общине, Развитие партнёрств',
    motivation: 'Почему вы хотите стать амбассадором?',
    motivationPlaceholder: 'Расскажите о вашей мотивации и о том, как вы можете помочь...',
    submit: 'Подать заявку',
    submitting: 'Отправка...',
    successTitle: 'Спасибо!',
    successDescription: 'Ваша заявка получена. Мы свяжемся с вами в ближайшее время для обсуждения следующих шагов.',
  },
  ar: {
    programTitle: 'برنامج السفراء الدوليين',
    programSubtitle: 'ساعد مؤسسة Walk of Life على النمو عالميًا',
    description: 'سفراء مؤسسة Walk of Life في الخارج هم ممثلون موثوقون يساعدون على توسيع أثرنا خارج إسرائيل من خلال فتح الأبواب أمام المتبرعين والمجتمعات والشركاء الدوليين. يقوم السفير بنشر الوعي برسالتنا، وتقديم المؤسسة لجهات داعمة محتملة، وبناء علاقات طويلة الأمد تتحول إلى دعم ملموس للبالغين من المرضى في المراحل النهائية ولعائلاتهم.',
    responsibilitiesTitle: 'المهام الأساسية',
    responsibilities: [
      { icon: Megaphone, text: 'تمثيل المؤسسة في بلدك وشرح رسالتنا بوضوح ومصداقية' },
      { icon: Handshake, text: 'ربط المؤسسة بمتبرعين محتملين، مؤسسات خيرية، قادة في العمل الخيري، وشركات عبر مسؤولي المسؤولية الاجتماعية' },
      { icon: Users, text: 'إجراء التعارفات، وتسهيل الاجتماعات، والمساعدة في دفع العلاقات نحو خطوات عملية' },
      { icon: Globe, text: 'دعم جهود التوعية المحلية (فعاليات مجتمعية، مؤسسات دينية/مجتمعية، تواصل رقمي، وفرص إعلامية)' },
      { icon: Search, text: 'تحديد فرص التمويل (حملات مطابقة التبرعات، منح، رعايات، دوائر تبرع)' },
      { icon: BookOpen, text: 'تقديم فهم للسياق الثقافي والمحلي لتكييف الرسائل وطريقة التواصل' },
    ],
    whoFitsTitle: 'لمن يناسب هذا الدور',
    whoFitsText: 'لأشخاص لديهم شبكة علاقات قوية، ومهارات تواصل جيدة، والتزام حقيقي بالكرامة والرحمة وتقديم دعم عملي للعائلات في أصعب مراحل الحياة. الخبرة في جمع التبرعات أو قيادة المجتمع أو تطوير الشراكات ميزة إضافية، لكن الموثوقية والإنسانية هي الأهم.',
    whatWeProvideTitle: 'ما الذي نوفره',
    whatWeProvide: [
      'مواد جاهزة ونقاط حديث واضحة (ملخص تعريفي، عرض تقديمي، تحديثات أثر)',
      'تواصل مباشر مع قيادة المؤسسة للتنسيق والمتابعة',
      'عملية واضحة لإدارة التعارفات والتواصل مع المتبرعين',
      'اعتراف رسمي بك كسفير/سفيرة دولي(ة) لمؤسسة Walk of Life',
    ],
    formTitle: 'نموذج طلب السفير',
    firstName: 'الاسم الأول',
    lastName: 'اسم العائلة',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    country: 'البلد',
    city: 'المدينة',
    background: 'الخلفية المهنية (اختياري)',
    backgroundPlaceholder: 'مثلاً: جمع التبرعات، قيادة المجتمع، تطوير الشراكات',
    motivation: 'لماذا تريد أن تصبح سفيرًا/سفيرة؟',
    motivationPlaceholder: 'أخبرنا عن دوافعك وكيف يمكنك المساعدة...',
    submit: 'تقديم الطلب',
    submitting: 'جارٍ الإرسال...',
    successTitle: 'شكرًا لك!',
    successDescription: 'تم استلام طلبك. سنتواصل معك قريبًا لمناقشة الخطوات التالية.',
  },
};

interface AmbassadorSectionProps {
  language?: string;
}

export default function AmbassadorSection({ language = 'en' }: AmbassadorSectionProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    background: '',
    motivation: '',
  });

  const t = content[language as keyof typeof content] || content.en;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const validated = ambassadorSchema.parse(formData);
      setIsSubmitting(true);

      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: `${validated.firstName} ${validated.lastName}`,
          email: validated.email,
          phone: validated.phone,
          message: `🌍 International Ambassador Application\n\nCountry: ${validated.country}\nCity: ${validated.city}\nBackground: ${validated.background || 'N/A'}\nMotivation: ${validated.motivation}`,
          subject: `New Ambassador Application - ${validated.firstName} ${validated.lastName} (${validated.country})`,
        },
      });

      if (error || data?.success === false) {
        throw new Error(data?.error || 'Failed to submit application');
      }

      toast({
        title: t.successTitle,
        description: t.successDescription,
      });

      setFormData({ firstName: '', lastName: '', email: '', phone: '', country: '', city: '', background: '', motivation: '' });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({ title: 'Form Error', description: error.errors[0].message, variant: 'destructive' });
      } else {
        const msg = error instanceof Error ? error.message : 'Unknown error';
        toast({ title: 'Error', description: msg, variant: 'destructive' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="ambassador" className="scroll-mt-24">
      {/* Ambassador Info */}
      <Card className="mb-8 overflow-hidden border-primary/20">
        <CardHeader className="bg-primary/5">
          <div className="flex items-center gap-3">
            <Globe className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl md:text-3xl text-primary">{t.programTitle}</CardTitle>
              <p className="text-muted-foreground mt-1">{t.programSubtitle}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <p className="text-muted-foreground leading-relaxed">{t.description}</p>

          <div>
            <h3 className="font-semibold text-lg mb-3 text-primary">{t.responsibilitiesTitle}</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {t.responsibilities.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <item.icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-primary">{t.whoFitsTitle}</h3>
              <p className="text-sm text-muted-foreground">{t.whoFitsText}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-primary">{t.whatWeProvideTitle}</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                {t.whatWeProvide.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ambassador Application Form */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-center gap-4">
            <img src={logoForm} alt="Walk of Life Foundation" className="h-16 w-auto" />
            <CardTitle className="text-2xl text-center text-primary">{t.formTitle}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="amb-firstName"><User className="inline h-4 w-4 mr-1" />{t.firstName}</Label>
                <Input id="amb-firstName" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amb-lastName">{t.lastName}</Label>
                <Input id="amb-lastName" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="amb-email"><Mail className="inline h-4 w-4 mr-1" />{t.email}</Label>
                <Input id="amb-email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amb-phone"><Phone className="inline h-4 w-4 mr-1" />{t.phone}</Label>
                <Input id="amb-phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="amb-country"><Globe className="inline h-4 w-4 mr-1" />{t.country}</Label>
                <Input id="amb-country" value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amb-city"><MapPin className="inline h-4 w-4 mr-1" />{t.city}</Label>
                <Input id="amb-city" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amb-background">{t.background}</Label>
              <Input id="amb-background" placeholder={t.backgroundPlaceholder} value={formData.background} onChange={(e) => setFormData({ ...formData, background: e.target.value })} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amb-motivation"><MessageSquare className="inline h-4 w-4 mr-1" />{t.motivation}</Label>
              <Textarea id="amb-motivation" rows={4} placeholder={t.motivationPlaceholder} value={formData.motivation} onChange={(e) => setFormData({ ...formData, motivation: e.target.value })} required />
            </div>

            <Button type="submit" size="lg" className="w-full text-lg font-bold bg-primary hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting ? t.submitting : t.submit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
