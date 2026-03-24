import { Newspaper, Calendar, Download, Mail } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import newsletterIcon from '@/assets/newsletter-icon.png';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { useRecaptcha } from '@/hooks/useRecaptcha';

interface Newsletter {
  id: string;
  title: string;
  description: string;
  file_url: string;
  issue_number: number;
  publish_date: string;
  display_order: number;
}

const subscriptionSchema = z.object({
  firstName: z.string().trim().min(1, { message: "שם פרטי חובה" }).max(100),
  lastName: z.string().trim().min(1, { message: "שם משפחה חובה" }).max(100),
  email: z.string().trim().email({ message: "כתובת מייל לא תקינה" }).max(255)
});

export default function Newsletter() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [newsletters, setNewsletters] = useState<Newsletter[]>([]);
  const [loading, setLoading] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { executeRecaptcha } = useRecaptcha();

  useEffect(() => {
    fetchNewsletters();
  }, []);

  const fetchNewsletters = async () => {
    try {
      const { data, error } = await supabase
        .from('newsletters')
        .select('*')
        .order('display_order', { ascending: false });

      if (error) throw error;
      setNewsletters(data || []);
    } catch (error) {
      console.error('Error fetching newsletters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate all fields
      subscriptionSchema.parse({ firstName, lastName, email });
      
      setIsSubmitting(true);

      // Execute reCAPTCHA
      const recaptchaToken = await executeRecaptcha('newsletter_subscription');
      if (!recaptchaToken) {
        throw new Error('reCAPTCHA verification failed');
      }

      // Verify reCAPTCHA token
      const verifyResponse = await supabase.functions.invoke('verify-recaptcha', {
        body: { 
          token: recaptchaToken,
          formType: 'newsletter_subscription',
          userIdentifier: email 
        },
      });

      if (verifyResponse.error || !verifyResponse.data?.success) {
        throw new Error('Security verification failed');
      }

      let response;
      try {
        response = await supabase.functions.invoke('send-newsletter-subscription', {
          body: { firstName, lastName, email, language }
        });
      } catch (invokeErr: any) {
        throw new Error(language === 'he' ? 'אירעה שגיאה בהרשמה' : 'Subscription error');
      }

      // Handle errors from the server (returned as 200 with success: false)
      if (response.error || response.data?.success === false) {
        const serverMsg = response.data?.error;
        throw new Error(serverMsg || (language === 'he' ? 'אירעה שגיאה בהרשמה' : 'Subscription error'));
      }

      toast({
        title: language === 'he' ? 'הרשמה הצליחה!' : 'Subscription successful!',
        description: language === 'he' 
          ? 'תודה שנרשמת לקבלת עדכונים. נשלח אליך את הגיליונות החדשים.' 
          : 'Thank you for subscribing. We will send you new issues.',
      });
      
      setFirstName('');
      setLastName('');
      setEmail('');
    } catch (error: any) {
      console.error('Subscription error:', error);
      
      let errorMessage = language === 'he' 
        ? 'אירעה שגיאה בהרשמה. אנא נסה שוב.' 
        : 'An error occurred during subscription. Please try again.';
      
      if (error instanceof z.ZodError) {
        errorMessage = error.errors[0].message;
      } else if (error.message === 'Security verification failed') {
        errorMessage = language === 'he' ? 'אימות האבטחה נכשל. אנא נסה שנית.' : 'Security verification failed. Please try again.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: language === 'he' ? 'שגיאה' : 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const latestNewsletter = newsletters[0];
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            {t.newsletter.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.newsletter.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-elevated">
            <CardHeader className="text-center">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">{t.newsletter.subscribeTitle}</CardTitle>
              <CardDescription>
                {t.newsletter.subscribeDesc}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-4 max-w-md mx-auto">
                <div className="grid grid-cols-2 gap-3">
                  <Input 
                    type="text" 
                    placeholder={language === 'he' ? 'שם פרטי' : language === 'ar' ? 'الاسم الأول' : language === 'ru' ? 'Имя' : 'First Name'}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={isSubmitting}
                    required
                  />
                  <Input 
                    type="text" 
                    placeholder={language === 'he' ? 'שם משפחה' : language === 'ar' ? 'اسم العائلة' : language === 'ru' ? 'Фамилия' : 'Last Name'}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    disabled={isSubmitting}
                    required
                  />
                </div>
                <Input 
                  type="email" 
                  placeholder={t.newsletter.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:self-center">
                  {isSubmitting ? (language === 'he' ? 'שולח...' : 'Sending...') : t.newsletter.subscribe}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
          {latestNewsletter && (
            <Card className="card-elevated">
              <CardHeader>
                <Newspaper className="h-10 w-10 text-primary mb-2" />
                <CardTitle>{t.newsletter.latestIssue} {latestNewsletter.issue_number}</CardTitle>
                <CardDescription>{latestNewsletter.publish_date}</CardDescription>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-2">{latestNewsletter.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {latestNewsletter.description}
                </p>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <a href={latestNewsletter.file_url} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 me-2" />
                    {t.newsletter.downloadPdf}
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}

          <Card className="card-elevated">
            <CardHeader>
              <Calendar className="h-10 w-10 text-primary mb-2" />
              <CardTitle>{t.newsletter.archive}</CardTitle>
              <CardDescription>{t.newsletter.previousIssues}</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-4 text-muted-foreground">{t.newsletter.loading}</div>
              ) : newsletters.length === 0 ? (
                <div className="text-center py-4 text-muted-foreground">{t.newsletter.noNewsletters}</div>
              ) : (
                <div className="space-y-3">
                  {newsletters.slice(1).map((newsletter) => (
                    <div key={newsletter.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <img src={newsletterIcon} alt="" className="h-5 w-5" />
                        <div className="flex flex-col">
                          <span className="font-medium">{newsletter.title}</span>
                          <span className="text-xs text-muted-foreground">{newsletter.publish_date}</span>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        asChild
                      >
                        <a href={newsletter.file_url} target="_blank" rel="noopener noreferrer">
                          <Download className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-4xl mx-auto card-elevated">
          <CardHeader>
            <Newspaper className="h-10 w-10 text-primary mb-2" />
            <CardTitle>{t.newsletter.aboutTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              {t.newsletter.aboutDesc}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-primary mb-2">{t.newsletter.whatIncludes}</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>סיפורי השראה מהשטח</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>עדכונים על פעילויות העמותה</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>מידע רפואי ומעשי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>ראיונות עם מומחים</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">{t.newsletter.forWhom}</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>מטופלים ומשפחותיהם</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>מתנדבים ותומכים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>אנשי מקצוע בתחום הבריאות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>כל מי שמעוניין בנושא</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
