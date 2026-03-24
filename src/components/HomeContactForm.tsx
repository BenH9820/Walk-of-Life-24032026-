import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useRecaptcha } from '@/hooks/useRecaptcha';
import { Link } from 'react-router-dom';
import { Heart, HandHeart, Send, Newspaper } from 'lucide-react';

export default function HomeContactForm() {
  const { language, dir } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { executeRecaptcha } = useRecaptcha();

  const content = {
    he: {
      title: 'בואו נהיה בקשר',
      firstName: 'שם פרטי',
      lastName: 'שם משפחה',
      phone: 'מספר טלפון',
      email: 'כתובת דוא"ל',
      send: 'שלח',
      donate: 'תרום לעמותה',
      volunteer: 'הצטרף כמתנדב',
      successTitle: '✅ ההודעה נשלחה בהצלחה',
      successDesc: 'תודה שפנית אלינו. נחזור אליך בהקדם.',
      errorTitle: 'שגיאה',
      errorDesc: 'אירעה שגיאה בשליחת הטופס. נסה שוב.',
      newsletterTitle: 'הרשמו לידיעון',
      newsletterPlaceholder: 'כתובת דוא"ל',
      newsletterButton: 'הרשמה',
      newsletterSuccess: 'נרשמת בהצלחה לידיעון!',
      newsletterError: 'שגיאה בהרשמה. נסה שוב.',
    },
    en: {
      title: 'Contact Us',
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone Number',
      email: 'Email Address',
      send: 'Send',
      donate: 'Donate',
      volunteer: 'Volunteer',
      successTitle: '✅ Message sent successfully',
      successDesc: 'Thank you for contacting us. We will get back to you soon.',
      errorTitle: 'Error',
      errorDesc: 'An error occurred. Please try again.',
      newsletterTitle: 'Subscribe to Newsletter',
      newsletterPlaceholder: 'Email address',
      newsletterButton: 'Subscribe',
      newsletterSuccess: 'Successfully subscribed!',
      newsletterError: 'Subscription error. Please try again.',
    },
    ru: {
      title: 'Связаться с нами',
      firstName: 'Имя',
      lastName: 'Фамилия',
      phone: 'Номер телефона',
      email: 'Электронная почта',
      send: 'Отправить',
      donate: 'Пожертвовать',
      volunteer: 'Стать волонтёром',
      successTitle: '✅ Сообщение отправлено',
      successDesc: 'Спасибо за обращение. Мы свяжемся с вами в ближайшее время.',
      errorTitle: 'Ошибка',
      errorDesc: 'Произошла ошибка. Пожалуйста, попробуйте снова.',
      newsletterTitle: 'Подписка на рассылку',
      newsletterPlaceholder: 'Электронная почта',
      newsletterButton: 'Подписаться',
      newsletterSuccess: 'Вы успешно подписались!',
      newsletterError: 'Ошибка подписки. Попробуйте снова.',
    },
    ar: {
      title: 'اتصل بنا',
      firstName: 'الاسم الأول',
      lastName: 'اسم العائلة',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني',
      send: 'إرسال',
      donate: 'تبرع',
      volunteer: 'تطوع',
      successTitle: '✅ تم إرسال الرسالة بنجاح',
      successDesc: 'شكراً لتواصلك معنا. سنرد عليك قريباً.',
      errorTitle: 'خطأ',
      errorDesc: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
      newsletterTitle: 'اشترك في النشرة',
      newsletterPlaceholder: 'البريد الإلكتروني',
      newsletterButton: 'اشتراك',
      newsletterSuccess: 'تم الاشتراك بنجاح!',
      newsletterError: 'خطأ في الاشتراك. حاول مرة أخرى.',
    },
    fr: {
      title: 'Contactez-nous',
      firstName: 'Prénom',
      lastName: 'Nom de famille',
      phone: 'Numéro de téléphone',
      email: 'Adresse e-mail',
      send: 'Envoyer',
      donate: 'Faire un don',
      volunteer: 'Devenir bénévole',
      successTitle: '✅ Message envoyé avec succès',
      successDesc: 'Merci de nous avoir contactés. Nous vous répondrons bientôt.',
      errorTitle: 'Erreur',
      errorDesc: 'Une erreur est survenue. Veuillez réessayer.',
      newsletterTitle: "S'abonner à la newsletter",
      newsletterPlaceholder: 'Adresse e-mail',
      newsletterButton: "S'abonner",
      newsletterSuccess: 'Abonnement réussi !',
      newsletterError: "Erreur d'abonnement. Veuillez réessayer.",
    },
  };

  const text = content[language as keyof typeof content] || content.he;

  const withTimeout = async <T,>(promise: Promise<T>, timeoutMs = 12000): Promise<T> => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Request timeout')), timeoutMs);
    });

    try {
      return await Promise.race([promise, timeoutPromise]);
    } finally {
      clearTimeout(timeoutId!);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);

    try {
      const recaptchaToken = await executeRecaptcha('home_contact_form');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      const formData = new FormData(form);
      const firstName = formData.get('firstName') as string;
      const lastName = formData.get('lastName') as string;
      const data = {
        name: `${firstName} ${lastName}`.trim(),
        email: (formData.get('contact_email') as string),
        phone: formData.get('phone') as string,
        message: `פנייה מטופס הבית - ${firstName} ${lastName}`,
      };

      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'home_contact_form',
          userIdentifier: data.email 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      const response = await supabase.functions.invoke('send-contact-email', {
        body: data,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      const result = response.data;
      
      if (result && typeof result === 'object' && result.success === true) {
        toast({
          title: text.successTitle,
          description: text.successDesc,
        });
        form.reset();
      } else {
        throw new Error(result?.error || 'Failed to send');
      }
    } catch (error: any) {
      console.error('Home contact form error:', error);
      toast({
        title: text.errorTitle,
        description: text.errorDesc,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribing(true);

    // Hard safety: never let button stay loading forever
    const hardStopId = setTimeout(() => setIsSubscribing(false), 15000);

    try {
      const recaptchaToken = await withTimeout(executeRecaptcha('newsletter_subscription'), 8000);
      if (!recaptchaToken) throw new Error('reCAPTCHA failed');

      const verifyResponse = await withTimeout(
        supabase.functions.invoke('verify-recaptcha', {
          body: { token: recaptchaToken, formType: 'newsletter_subscription', userIdentifier: newsletterEmail },
        })
      );
      if (verifyResponse.error || !verifyResponse.data?.success) throw new Error('Security verification failed');

      const response = await withTimeout(
        supabase.functions.invoke('send-newsletter-subscription', {
          body: { firstName: '', lastName: '', email: newsletterEmail, language },
        })
      );

      if (response.error || response.data?.success === false) {
        throw new Error(response.data?.error || 'Subscription error');
      }

      toast({ title: '✅', description: text.newsletterSuccess });
      setNewsletterEmail('');
    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      const errorMsg = error?.message || '';
      const isAlreadySubscribed = errorMsg.includes('כבר רשומה') || errorMsg.includes('already subscribed');
      if (isAlreadySubscribed) {
        toast({ title: '📧', description: language === 'he' ? 'כתובת המייל כבר רשומה לקבלת עדכונים' : 'This email is already subscribed to our newsletter' });
      } else {
        toast({ title: text.errorTitle, description: text.newsletterError, variant: 'destructive' });
      }
    } finally {
      clearTimeout(hardStopId);
      setIsSubscribing(false);
    }
  };

  return (
    <section className="pt-6 sm:pt-10 pb-0 bg-gradient-to-b from-gray-50 to-white">
      <div className="container max-w-xl mx-auto px-4">
        <Card className="shadow-md">
          <CardHeader className="text-center py-3">
            <CardTitle className="text-lg sm:text-xl font-bold">{text.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 pb-4">
            <form onSubmit={handleSubmit} className="space-y-3" dir={dir}>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="firstName" className="text-sm">{text.firstName}</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={50}
                    className="text-right h-9"
                    dir={dir}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="lastName" className="text-sm">{text.lastName}</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={50}
                    className="text-right h-9"
                    dir={dir}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="phone" className="text-sm">{text.phone}</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    pattern="^05\d{8}$"
                    placeholder="05XXXXXXXX"
                    className="text-right h-9"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="contact_email" className="text-sm">{text.email}</Label>
                  <Input
                    id="contact_email"
                    name="contact_email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    className="text-right h-9"
                    dir="ltr"
                  />
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full font-bold h-9 bg-primary/80 hover:bg-primary/70"
                disabled={isSubmitting}
              >
                {isSubmitting ? '...' : text.send}
                <Send className="ms-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Newsletter Subscription Widget */}
        <div className="mt-4 bg-primary/5 border border-primary/20 rounded-lg p-4" dir={dir}>
          <div className="flex items-center gap-2 mb-2">
            <Newspaper className="h-5 w-5 text-primary flex-shrink-0" />
            <h3 className="text-sm font-extrabold text-primary">{text.newsletterTitle}</h3>
          </div>
          <form onSubmit={handleNewsletterSubscribe} className="flex gap-2">
            <Input
              type="email"
              id="newsletter_email_input"
              name="newsletter_email"
              autoComplete="off"
              placeholder={text.newsletterPlaceholder}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="h-9 flex-1 text-sm"
              dir="ltr"
              disabled={isSubscribing}
            />
            <Button
              type="submit"
              size="sm"
              className="h-9 px-4 font-bold text-sm"
              disabled={isSubscribing}
            >
              {isSubscribing ? '...' : text.newsletterButton}
            </Button>
          </form>
        </div>
        
        {/* CTA Buttons - Outside the card */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Button 
            asChild 
            className="flex-1 bg-primary hover:bg-primary/90 font-bold text-primary-foreground"
          >
            <Link to="/donate" className="flex items-center justify-center gap-2">
              <Heart className="h-5 w-5 fill-current" />
              {text.donate}
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline"
            className="flex-1 border-primary text-primary hover:bg-primary/10 font-bold"
          >
            <Link to="/volunteers" className="flex items-center justify-center gap-2">
              <HandHeart className="h-5 w-5" />
              {text.volunteer}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
