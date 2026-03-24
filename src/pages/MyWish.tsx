import { Heart, Star, Sparkles, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export default function MyWish() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="container py-16">
        <div className="text-center mb-12" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
            {t.myWishPage.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.myWishPage.subtitle}
          </p>
          
          {/* כפתור הגשת בקשה - מהבהב */}
          <div className="mt-8">
            <Button 
              size="lg" 
              onClick={() => navigate('/submit-forms')}
              className="animate-pulse shadow-lg hover:shadow-xl transition-all duration-300 bg-secondary hover:bg-secondary/90"
            >
              <Send className={`h-5 w-5 ${language === 'he' || language === 'ar' ? 'ml-2' : 'mr-2'}`} />
              {language === 'en' ? 'Submit a Wish Request' : language === 'ru' ? 'Подать заявку на желание' : language === 'ar' ? 'تقديم طلب أمنية' : language === 'fr' ? 'Soumettre une demande de souhait' : 'הגשת בקשה למשאלה'}
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          <Card className="card-elevated">
            <CardHeader dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              <Star className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t.myWishPage.whatIsWishTitle}</CardTitle>
              <CardDescription>
                {t.myWishPage.whatIsWishDesc}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="card-elevated">
            <CardHeader dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              <Sparkles className="h-12 w-12 text-primary mb-4" />
              <CardTitle>{t.myWishPage.howItWorksTitle}</CardTitle>
              <CardDescription>
                {t.myWishPage.howItWorksDesc}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="max-w-3xl mx-auto card-elevated mb-8">
          <CardHeader>
            <CardTitle className="text-center text-2xl text-destructive" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              {t.myWishPage.limitationsTitle}
            </CardTitle>
            <CardDescription className="text-center" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              {t.myWishPage.limitationsSubtitle}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation1}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation2}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation3}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation4}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation5}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation6}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation7}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-destructive mt-1">•</span>
                <span>{t.myWishPage.limitation8}</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="max-w-3xl mx-auto card-elevated">
          <CardHeader>
            <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle className="text-center text-2xl" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              {t.myWishPage.shareWishTitle}
            </CardTitle>
            <CardDescription className="text-center" dir={language === 'he' || language === 'ar' ? 'rtl' : 'ltr'}>
              {t.myWishPage.shareWishDesc}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button size="lg" asChild>
              <a href="/contact">{t.myWishPage.contactButton}</a>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
