import { Phone, Mail, MapPin, Clock, Copy, Check, Lock, Shield, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useState } from 'react';
import { useRecaptcha } from '@/hooks/useRecaptcha';

export default function Contact() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const { executeRecaptcha } = useRecaptcha();

  const content = {
    he: {
      title: 'צור קשר',
      subtitle: 'אנחנו כאן בשבילך 24/7',
      form: 'שלח הודעה',
      name: 'שם מלא',
      email: 'דוא"ל',
      phone: 'טלפון',
      message: 'הודעה',
      send: 'שלח',
      hotline: 'קו חם 24/7',
      emailLabel: 'דוא"ל',
      emailWish: 'להגשמת משאלה',
      emailDonation: 'לתרומה',
      emailOffice: 'למשרד העמותה',
      emailAccounting: 'להנה"ח',
      address: 'כתובת',
      hours: 'שעות פעילות',
      hoursText: 'זמינים 24 שעות ביממה, 7 ימים בשבוע',
    },
    en: {
      title: 'Contact Us',
      subtitle: 'We\'re here for you 24/7',
      form: 'Send a Message',
      name: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      send: 'Send',
      hotline: '24/7 Hotline',
      emailLabel: 'Email',
      emailWish: 'For Wish Fulfillment',
      emailDonation: 'For Donations',
      emailOffice: 'Organization Office',
      emailAccounting: 'Accounting',
      address: 'Address',
      hours: 'Hours',
      hoursText: 'Available 24 hours a day, 7 days a week',
    },
    ru: {
      title: 'Связаться с нами',
      subtitle: 'Мы здесь для вас 24/7',
      form: 'Отправить сообщение',
      name: 'Полное имя',
      email: 'Эл. почта',
      phone: 'Телефон',
      message: 'Сообщение',
      send: 'Отправить',
      hotline: 'Горячая линия 24/7',
      emailLabel: 'Эл. почта',
      emailWish: 'Для исполнения желания',
      emailDonation: 'Для пожертвований',
      emailOffice: 'Офис организации',
      emailAccounting: 'Бухгалтерия',
      address: 'Адрес',
      hours: 'Часы работы',
      hoursText: 'Доступны 24 часа в сутки, 7 дней в неделю',
    },
    ar: {
      title: 'اتصل بنا',
      subtitle: 'نحن هنا من أجلك 24/7',
      form: 'إرسال رسالة',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      message: 'الرسالة',
      send: 'إرسال',
      hotline: 'خط ساخن 24/7',
      emailLabel: 'البريد الإلكتروني',
      emailWish: 'لتحقيق الأمنية',
      emailDonation: 'للتبرعات',
      emailOffice: 'مكتب المنظمة',
      emailAccounting: 'المحاسبة',
      address: 'العنوان',
      hours: 'ساعات العمل',
      hoursText: 'متاح 24 ساعة في اليوم، 7 أيام في الأسبوع',
    },
    fr: {
      title: 'Contactez-nous',
      subtitle: 'Nous sommes là pour vous 24/7',
      form: 'Envoyer un message',
      name: 'Nom complet',
      email: 'E-mail',
      phone: 'Téléphone',
      message: 'Message',
      send: 'Envoyer',
      hotline: 'Ligne directe 24/7',
      emailLabel: 'E-mail',
      emailWish: 'Pour la réalisation de souhait',
      emailDonation: 'Pour les dons',
      emailOffice: 'Bureau de l\'organisation',
      emailAccounting: 'Comptabilité',
      address: 'Adresse',
      hours: 'Heures d\'ouverture',
      hoursText: 'Disponible 24 heures sur 24, 7 jours sur 7',
    },
  };

  const text = content[language as keyof typeof content] || content.en;

  const copyToClipboard = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      toast({
        title: language === 'he' ? 'הועתק ללוח' : 'Copied to clipboard',
        description: email,
      });
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch (err) {
      toast({
        title: language === 'he' ? 'שגיאה' : 'Error',
        description: language === 'he' ? 'לא ניתן להעתיק' : 'Failed to copy',
        variant: 'destructive',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // Save form reference before async operations
    setIsSubmitting(true);

    try {
      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('contact_form');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      const formData = new FormData(form);
      const data = {
        name: formData.get('name') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        message: formData.get('message') as string,
      };

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'contact_form',
          userIdentifier: data.email 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }
      const response = await supabase.functions.invoke('send-contact-email', {
        body: data,
      });

      // Check for network/invoke errors first
      if (response.error) {
        throw new Error(response.error.message);
      }

      // Parse response data
      const result = response.data;
      
      // Check if the edge function returned success
      if (result && typeof result === 'object' && result.success === true) {
        toast({
          title: language === 'he' ? '✅ ההודעה נשלחה בהצלחה' : '✅ Message sent successfully',
          description: language === 'he' 
            ? '🔐 המידע הועבר בצורה מוצפנת ומאובטחת\n\nתודה שפניתה לעמותת משעול החיים. נחזור אליך בהקדם.' 
            : '🔐 Your information was sent securely and encrypted\n\nThank you for contacting Windows of Light. We will get back to you soon.',
        });

        form.reset();
      } else {
        // Edge function returned an error
        throw new Error(result?.error || 'Failed to send email');
      }
    } catch (error: any) {
      console.error('Contact form error:', error);
      toast({
        title: language === 'he' ? 'שגיאה' : 'Error',
        description: error.message === 'Security verification failed'
          ? (language === 'he' ? 'אימות האבטחה נכשל. אנא נסה שנית.' : 'Security verification failed. Please try again.')
          : (language === 'he' ? 'אירעה שגיאה בשליחת ההודעה. אנא נסה שנית.' : 'An error occurred while sending the message. Please try again.'),
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-12">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{text.title}</h1>
        <p className="text-xl text-muted-foreground">{text.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="space-y-6 animate-scale-in">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                {text.hotline}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <a href="tel:051-558-5368" className="text-2xl font-bold text-primary hover:underline" dir="ltr">
                051-558-5368
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                {text.emailLabel}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">{text.emailWish}:</p>
                  <a
                    href="mailto:wish@wol.org.il"
                    className="text-primary hover:underline cursor-pointer inline-block text-base font-semibold"
                    dir="ltr"
                    onClick={(e) => {
                      window.location.href = 'mailto:wish@wol.org.il';
                    }}
                  >
                    wish@wol.org.il
                  </a>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('wish@wol.org.il')}
                  className="shrink-0"
                >
                  {copiedEmail === 'wish@wol.org.il' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">{text.emailDonation}:</p>
                  <a
                    href="mailto:donations@wol.org.il"
                    className="text-primary hover:underline cursor-pointer inline-block text-base font-semibold"
                    dir="ltr"
                    onClick={(e) => {
                      window.location.href = 'mailto:donations@wol.org.il';
                    }}
                  >
                    donations@wol.org.il
                  </a>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('donations@wol.org.il')}
                  className="shrink-0"
                >
                  {copiedEmail === 'donations@wol.org.il' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">{text.emailOffice}:</p>
                  <a
                    href="mailto:office@wol.org.il"
                    className="text-primary hover:underline cursor-pointer inline-block text-base font-semibold"
                    dir="ltr"
                    onClick={(e) => {
                      window.location.href = 'mailto:office@wol.org.il';
                    }}
                  >
                    office@wol.org.il
                  </a>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('office@wol.org.il')}
                  className="shrink-0"
                >
                  {copiedEmail === 'office@wol.org.il' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">{text.emailAccounting}:</p>
                  <a
                    href="mailto:accounting@wol.org.il"
                    className="text-primary hover:underline cursor-pointer inline-block text-base font-semibold"
                    dir="ltr"
                    onClick={(e) => {
                      window.location.href = 'mailto:accounting@wol.org.il';
                    }}
                  >
                    accounting@wol.org.il
                  </a>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard('accounting@wol.org.il')}
                  className="shrink-0"
                >
                  {copiedEmail === 'accounting@wol.org.il' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                {text.hours}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>{text.hoursText}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-emerald-600" />
              {text.form}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Security Notice */}
            <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3">
              <p className="text-sm text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <Shield className="h-4 w-4 flex-shrink-0" />
                <span>{language === 'en' ? 'Your information is transmitted securely and encrypted' : 'המידע שלך מועבר בצורה מוצפנת ומאובטחת'}</span>
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="name">{text.name}</Label>
                <Input id="name" name="name" required />
              </div>
              <div>
                <Label htmlFor="email">{text.email}</Label>
                <Input id="email" name="email" type="email" required />
              </div>
              <div>
                <Label htmlFor="phone">{text.phone}</Label>
                <Input id="phone" name="phone" type="tel" />
              </div>
              <div>
                <Label htmlFor="message">{text.message}</Label>
                <Textarea id="message" name="message" rows={5} required minLength={10} />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (language === 'he' ? 'שולח...' : 'Sending...') : text.send}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
