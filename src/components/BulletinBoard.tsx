import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { Megaphone, Heart, AlertCircle, Info, Star, Bell, ExternalLink, Phone, Mail } from 'lucide-react';
import bulletinPinLogo from '@/assets/bulletin-pin-logo.png';
import { Link } from 'react-router-dom';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

interface BulletinMessage {
  id: string;
  title: string;
  title_en: string | null;
  title_fr: string | null;
  title_ru: string | null;
  content: string;
  content_en: string | null;
  content_fr: string | null;
  content_ru: string | null;
  background_color: string;
  text_color: string;
  icon: string;
  link_url: string | null;
  link_text: string | null;
  link_text_en: string | null;
  link_text_fr: string | null;
  link_text_ru: string | null;
  image_url: string | null;
  display_order: number;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  megaphone: Megaphone,
  heart: Heart,
  alert: AlertCircle,
  info: Info,
  star: Star,
  bell: Bell,
};

export default function BulletinBoard() {
  const [messages, setMessages] = useState<BulletinMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from('bulletin_messages')
        .select('*')
        .eq('is_active', true)
        .or(`starts_at.is.null,starts_at.lte.${now}`)
        .or(`expires_at.is.null,expires_at.gte.${now}`)
        .order('display_order', { ascending: true });

      if (error) throw error;
      
      // Additional client-side filtering for complex date logic
      const filtered = (data || []).filter(msg => {
        const startsAt = msg.starts_at ? new Date(msg.starts_at) : null;
        const expiresAt = msg.expires_at ? new Date(msg.expires_at) : null;
        const currentTime = new Date();
        
        const hasStarted = !startsAt || startsAt <= currentTime;
        const notExpired = !expiresAt || expiresAt >= currentTime;
        
        return hasStarted && notExpired;
      });
      
      setMessages(filtered);
    } catch (error) {
      console.error('Error fetching bulletin messages:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || messages.length === 0) {
    return null;
  }

  return (
    <section className="py-1 sm:py-1.5 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5">
      <div className="container px-2 sm:px-3 md:px-4">
        {/* Decorative Frame */}
        <div className="relative max-w-5xl mx-auto">
          {/* Outer decorative border */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary rounded-lg transform rotate-1 opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-secondary rounded-lg transform -rotate-1 opacity-20"></div>
          
          {/* Main frame */}
          <div className="relative bg-white rounded-lg border-2 border-primary shadow-lg overflow-hidden">
            {/* Top decorative banner */}
            <div className="bg-gradient-to-r from-primary via-secondary to-primary py-1 sm:py-1.5 px-2">
              <div className="flex items-center justify-between gap-2">
                {/* Phone - Right side */}
                <a 
                  href="tel:051-558-5368" 
                  className="flex items-center gap-0.5 text-white hover:text-white/80 transition-colors text-[10px] sm:text-xs font-bold"
                  dir="ltr"
                >
                  <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  <span className="hidden sm:inline">051-558-5368</span>
                </a>
                
                {/* Title - Center */}
                <h2 className="text-sm sm:text-base md:text-lg font-bold text-center text-white flex items-center justify-center gap-0.5 sm:gap-1">
                  <img src={bulletinPinLogo} alt="" className="h-5 w-5 sm:h-6 sm:w-6 object-contain" />
                  {language === 'he' ? 'לוח מודעות' : 
                   language === 'ar' ? 'لوحة الإعلانات' : 
                   language === 'ru' ? 'Доска объявлений' : 
                   language === 'fr' ? 'Tableau d\'affichage' :
                   'Bulletin Board'}
                  <img src={bulletinPinLogo} alt="" className="h-5 w-5 sm:h-6 sm:w-6 object-contain" />
                </h2>
                
                {/* Email - Left side */}
                <a 
                  href="mailto:office@wol.org.il" 
                  className="flex items-center gap-0.5 text-white hover:text-white/80 transition-colors text-[10px] sm:text-xs font-bold"
                  dir="ltr"
                >
                  <Mail className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  <span className="hidden sm:inline">office@wol.org.il</span>
                </a>
              </div>
            </div>
            
            {/* Content background */}
            <div className="bg-gradient-to-b from-primary/5 to-secondary/5 p-1.5 sm:p-2" style={{ 
              backgroundImage: 'radial-gradient(circle at 20% 80%, hsl(180 100% 42% / 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, hsl(290 50% 35% / 0.1) 0%, transparent 50%)'
            }}>
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                plugins={[
                  Autoplay({
                    delay: 4000,
                    stopOnInteraction: true,
                    stopOnMouseEnter: true,
                  }),
                ]}
                className="w-full"
              >
                <CarouselContent className="-ml-1 sm:-ml-2">
                  {messages.map((message) => {
                    const IconComponent = iconMap[message.icon] || Megaphone;
                    const displayTitle = 
                      language === 'en' && message.title_en ? message.title_en :
                      language === 'fr' && message.title_fr ? message.title_fr :
                      language === 'ru' && message.title_ru ? message.title_ru :
                      message.title;
                    const displayContent = 
                      language === 'en' && message.content_en ? message.content_en :
                      language === 'fr' && message.content_fr ? message.content_fr :
                      language === 'ru' && message.content_ru ? message.content_ru :
                      message.content;
                    const displayLinkText = 
                      language === 'en' && message.link_text_en ? message.link_text_en :
                      language === 'fr' && message.link_text_fr ? message.link_text_fr :
                      language === 'ru' && message.link_text_ru ? message.link_text_ru :
                      message.link_text;
                    return (
                      <CarouselItem key={message.id} className="pl-1 basis-full sm:basis-1/2 lg:basis-1/3">
                        <div className="relative rounded-md p-1.5 sm:p-2 shadow-sm hover:shadow-md transition-all transform hover:-rotate-1 hover:scale-[1.02] border bg-white border-primary/30 h-full">
                          <img src={bulletinPinLogo} alt="" className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 w-4 h-4 object-contain" />
                          
                        <div className="flex items-start gap-1 sm:gap-1.5 mt-0.5">
                            {message.image_url ? (
                              <div className="flex-shrink-0 mt-0.5">
                                <img 
                                  src={message.image_url} 
                                  alt="" 
                                  className="h-8 w-8 sm:h-10 sm:w-10 object-contain rounded"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                />
                              </div>
                            ) : (
                              <div className="flex-shrink-0 mt-0.5 text-primary">
                                <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0 text-foreground">
                              <h3 className="font-bold text-xs sm:text-sm mb-0.5 break-words text-secondary">
                                {displayTitle}
                              </h3>
                              <p className="text-[10px] sm:text-xs text-muted-foreground break-words">
                                {displayContent}
                              </p>
                              {message.link_url && (
                                <div className="mt-1">
                                  {message.link_url.startsWith('/') ? (
                                    <Link
                                      to={message.link_url}
                                      className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-semibold text-primary underline hover:no-underline"
                                    >
                                      {displayLinkText || (language === 'he' ? 'למידע נוסף' : 'Learn more')}
                                      <ExternalLink className="h-2.5 w-2.5" />
                                    </Link>
                                  ) : (
                                    <a
                                      href={message.link_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-semibold text-primary underline hover:no-underline"
                                    >
                                      {displayLinkText || (language === 'he' ? 'למידע נוסף' : 'Learn more')}
                                      <ExternalLink className="h-2.5 w-2.5" />
                                    </a>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex -left-3 bg-white/80 hover:bg-white border-primary/30 h-6 w-6" />
                <CarouselNext className="hidden sm:flex -right-3 bg-white/80 hover:bg-white border-primary/30 h-6 w-6" />
              </Carousel>
            </div>
            
            {/* Bottom decorative border */}
            <div className="h-0.5 bg-gradient-to-r from-primary via-secondary to-primary"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
