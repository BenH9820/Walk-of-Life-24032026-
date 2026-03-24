import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MailX, CheckCircle, AlertCircle, Mail } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';

export default function NewsletterUnsubscribe() {
  const [searchParams] = useSearchParams();
  const { language } = useLanguage();
  const [status, setStatus] = useState<'loading' | 'confirm' | 'success' | 'error' | 'already'>('loading');
  const [email, setEmail] = useState('');
  
  const token = searchParams.get('token');

  useEffect(() => {
    if (token) {
      checkSubscription();
    } else {
      setStatus('confirm');
    }
  }, [token]);

  const checkSubscription = async () => {
    try {
      const { data, error } = await supabase
        .from('newsletter_subscriptions')
        .select('email, is_active')
        .eq('unsubscribe_token', token)
        .maybeSingle();

      if (error || !data) {
        setStatus('error');
        return;
      }

      setEmail(data.email);
      
      if (!data.is_active) {
        setStatus('already');
      } else {
        setStatus('confirm');
      }
    } catch (error) {
      console.error('Error checking subscription:', error);
      setStatus('error');
    }
  };

  const handleUnsubscribe = async () => {
    if (!token) {
      setStatus('error');
      return;
    }

    try {
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .update({ is_active: false })
        .eq('unsubscribe_token', token);

      if (error) throw error;
      setStatus('success');
    } catch (error) {
      console.error('Error unsubscribing:', error);
      setStatus('error');
    }
  };

  const getText = () => {
    const texts = {
      he: {
        title: 'הסרה מרשימת התפוצה',
        confirmTitle: 'האם ברצונך להסיר את עצמך מרשימת התפוצה?',
        confirmDesc: 'לאחר ההסרה לא תקבל/י יותר עדכונים מעמותת משעול החיים.',
        confirmButton: 'כן, הסר אותי מהרשימה',
        successTitle: 'הוסרת בהצלחה!',
        successDesc: 'לא תקבל/י יותר עדכונים מאיתנו. תמיד תוכל/י להירשם מחדש דרך האתר שלנו.',
        errorTitle: 'שגיאה',
        errorDesc: 'הקישור אינו תקף או שפג תוקפו. לפניות בנושא ניוזלטר צור/צרי קשר:',
        alreadyTitle: 'כבר הוסרת מהרשימה',
        alreadyDesc: 'כתובת המייל הזו כבר אינה ברשימת התפוצה שלנו.',
        contactEmail: 'office@wol.org.il',
        loading: 'טוען...',
      },
      en: {
        title: 'Unsubscribe from Newsletter',
        confirmTitle: 'Do you want to unsubscribe from our newsletter?',
        confirmDesc: 'After unsubscribing, you will no longer receive updates from Walk of Life Foundation.',
        confirmButton: 'Yes, unsubscribe me',
        successTitle: 'Successfully Unsubscribed!',
        successDesc: 'You will no longer receive updates from us. You can always re-subscribe through our website.',
        errorTitle: 'Error',
        errorDesc: 'This link is invalid or has expired. For newsletter inquiries, please contact:',
        alreadyTitle: 'Already Unsubscribed',
        alreadyDesc: 'This email address is already unsubscribed from our newsletter.',
        contactEmail: 'office@wol.org.il',
        loading: 'Loading...',
      },
      ar: {
        title: 'إلغاء الاشتراك من النشرة الإخبارية',
        confirmTitle: 'هل تريد إلغاء الاشتراك من نشرتنا الإخبارية؟',
        confirmDesc: 'بعد إلغاء الاشتراك، لن تتلقى تحديثات من مؤسسة مسيرة الحياة.',
        confirmButton: 'نعم، قم بإلغاء اشتراكي',
        successTitle: 'تم إلغاء الاشتراك بنجاح!',
        successDesc: 'لن تتلقى تحديثات منا بعد الآن. يمكنك دائمًا إعادة الاشتراك من خلال موقعنا.',
        errorTitle: 'خطأ',
        errorDesc: 'هذا الرابط غير صالح أو منتهي الصلاحية. للاستفسارات حول النشرة الإخبارية، يرجى الاتصال:',
        alreadyTitle: 'تم إلغاء الاشتراك بالفعل',
        alreadyDesc: 'هذا البريد الإلكتروني تم إلغاء اشتراكه من نشرتنا الإخبارية بالفعل.',
        contactEmail: 'office@wol.org.il',
        loading: 'جار التحميل...',
      },
      ru: {
        title: 'Отписка от рассылки',
        confirmTitle: 'Вы хотите отписаться от нашей рассылки?',
        confirmDesc: 'После отписки вы больше не будете получать обновления от фонда Walk of Life.',
        confirmButton: 'Да, отписать меня',
        successTitle: 'Успешно отписались!',
        successDesc: 'Вы больше не будете получать от нас обновления. Вы всегда можете подписаться снова на нашем сайте.',
        errorTitle: 'Ошибка',
        errorDesc: 'Эта ссылка недействительна или истекла. По вопросам рассылки обращайтесь:',
        alreadyTitle: 'Уже отписаны',
        alreadyDesc: 'Этот адрес электронной почты уже отписан от нашей рассылки.',
        contactEmail: 'office@wol.org.il',
        loading: 'Загрузка...',
      },
      fr: {
        title: 'Se désabonner de la newsletter',
        confirmTitle: 'Voulez-vous vous désabonner de notre newsletter?',
        confirmDesc: 'Après votre désabonnement, vous ne recevrez plus de mises à jour de la Fondation Walk of Life.',
        confirmButton: 'Oui, me désabonner',
        successTitle: 'Désabonnement réussi!',
        successDesc: 'Vous ne recevrez plus de mises à jour de notre part. Vous pouvez toujours vous réabonner via notre site.',
        errorTitle: 'Erreur',
        errorDesc: 'Ce lien est invalide ou a expiré. Pour les demandes concernant la newsletter, veuillez contacter:',
        alreadyTitle: 'Déjà désabonné',
        alreadyDesc: 'Cette adresse e-mail est déjà désabonnée de notre newsletter.',
        contactEmail: 'office@wol.org.il',
        loading: 'Chargement...',
      },
    };
    return texts[language as keyof typeof texts] || texts.he;
  };

  const t = getText();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          {status === 'loading' && (
            <>
              <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <CardTitle>{t.loading}</CardTitle>
            </>
          )}
          
          {status === 'confirm' && (
            <>
              <MailX className="h-12 w-12 text-orange-500 mx-auto mb-4" />
              <CardTitle>{t.confirmTitle}</CardTitle>
              <CardDescription className="mt-2">
                {email && <span className="font-medium block mb-2">{email}</span>}
                {t.confirmDesc}
              </CardDescription>
            </>
          )}
          
          {status === 'success' && (
            <>
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <CardTitle className="text-green-600">{t.successTitle}</CardTitle>
              <CardDescription className="mt-2">{t.successDesc}</CardDescription>
            </>
          )}
          
          {status === 'error' && (
            <>
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <CardTitle className="text-destructive">{t.errorTitle}</CardTitle>
              <CardDescription className="mt-2">
                {t.errorDesc}
                <a href={`mailto:${t.contactEmail}`} className="block mt-2 text-primary font-medium">
                  {t.contactEmail}
                </a>
              </CardDescription>
            </>
          )}
          
          {status === 'already' && (
            <>
              <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <CardTitle>{t.alreadyTitle}</CardTitle>
              <CardDescription className="mt-2">{t.alreadyDesc}</CardDescription>
            </>
          )}
        </CardHeader>
        
        {status === 'confirm' && token && (
          <CardContent>
            <Button 
              onClick={handleUnsubscribe} 
              variant="destructive" 
              className="w-full"
            >
              {t.confirmButton}
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
