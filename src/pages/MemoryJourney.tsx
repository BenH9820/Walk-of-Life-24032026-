import { useLanguage } from '@/contexts/LanguageContext';
import { BookHeart, Flower2, Camera, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo-moments.jpg';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';

interface MemoryStory {
  id: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: string | null;
  category: string;
}

interface Testimonial {
  id: string;
  author_name: string;
  content: string;
  date: string;
  display_order: number;
}

const categoryConfig = {
  'life-story': { icon: BookHeart, title: 'סיפור חיים', color: 'text-primary' },
  'memory-album': { icon: Camera, title: 'אלבום זיכרונות', color: 'text-primary' },
  'future-letters': { icon: MessageCircle, title: 'מכתבים לעתיד', color: 'text-primary' },
  'memory-garden': { icon: Flower2, title: 'גן הזיכרון', color: 'text-primary' },
};

export default function MemoryJourney() {
  const { t } = useLanguage();
  const [stories, setStories] = useState<MemoryStory[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
    fetchTestimonials();
  }, []);

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('memory_stories')
        .select('*')
        .order('category', { ascending: true })
        .order('display_order', { ascending: true });

      if (error) throw error;
      setStories(data || []);
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const renderCategory = (categoryKey: keyof typeof categoryConfig) => {
    const categoryStories = stories.filter(s => s.category === categoryKey);
    const config = categoryConfig[categoryKey];
    const IconComponent = config.icon;

    return (
      <div className="bg-card rounded-lg shadow-lg p-4 sm:p-6 md:p-8">
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <IconComponent className={`h-6 w-6 sm:h-8 sm:w-8 ${config.color}`} />
          <h3 className="text-xl sm:text-2xl font-semibold">{config.title}</h3>
        </div>
        
        {categoryStories.length > 0 ? (
          <div className="space-y-4 sm:space-y-6">
            {categoryStories.map((story) => (
              <div key={story.id} className="border-b last:border-b-0 pb-4 sm:pb-6 last:pb-0" dir={categoryKey === 'memory-album' ? 'ltr' : undefined}>
                {story.media_url && (
                  <div className="mb-3 -mx-4 sm:-mx-6 md:-mx-8">
                    {story.media_type === 'video' ? (
                      <video 
                        src={story.media_url} 
                        className="w-full max-h-[300px] sm:max-h-[400px] md:max-h-[500px] lg:max-h-[600px] bg-black"
                        controls
                        preload="metadata"
                      />
                    ) : (
                      <img 
                        src={story.media_url} 
                        alt={story.title}
                        className="w-full h-auto max-h-[250px] sm:max-h-[300px] md:max-h-[400px] lg:max-h-[500px] object-contain bg-muted/20"
                        loading="lazy"
                      />
                    )}
                  </div>
                )}
                <h4 className="font-semibold mb-2 text-left text-base sm:text-lg">{story.title}</h4>
                <p className="text-muted-foreground text-sm sm:text-base text-left whitespace-pre-wrap break-words">{story.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <p className="text-muted-foreground mb-6">
              {getDefaultDescription(categoryKey)}
            </p>
            <ul className="space-y-2 text-muted-foreground">
              {getDefaultBullets(categoryKey).map((bullet, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const getDefaultDescription = (category: string) => {
    const descriptions: Record<string, string> = {
      'life-story': 'אנחנו מסייעים למטופלים ומשפחות לתעד את סיפור החיים בצורה מיוחדת ומכבדת. מהרגעים הראשונים ועד להישגים והזיכרונות היקרים ביותר.',
      'memory-album': 'יצירת אלבום תמונות מותאם אישית המשלב תמונות, מכתבים ורגעים מיוחדים. מתנה נצחית למשפחה.',
      'future-letters': 'מטופלים יכולים לכתוב או להקליט מסרים לבני משפחה, שיימסרו בזמנים מיוחדים בעתיד – ימי נישואין, בר מצווה, ימי הולדת ועוד.',
      'memory-garden': 'דף זיכרון דיגיטלי מכבד שבו משפחות וחברים יכולים לשתף זיכרונות, תמונות ומסרים לכבוד היקירים שהלכו לעולמם.',
    };
    return descriptions[category] || '';
  };

  const getDefaultBullets = (category: string) => {
    const bullets: Record<string, string[]> = {
      'life-story': [
        'תיעוד וידאו ואודיו של סיפורים אישיים',
        'עריכה מקצועית ומכבדת',
        'שימור דיגיטלי לדורות הבאים'
      ],
      'memory-album': [
        'אלבום פיזי מעוצב בטוב טעם',
        'גרסה דיגיטלית לשיתוף',
        'הוספת טקסטים ומסרים אישיים'
      ],
      'future-letters': [
        'מכתבים כתובים או מוקלטים',
        'הגדרת תאריכי משלוח עתידיים',
        'שמירה מאובטחת ופרטית'
      ],
      'memory-garden': [
        'עמוד זיכרון אישי ומעוצב',
        'אפשרות לשיתוף משפחתי',
        'שימור זיכרון לדורות'
      ],
    };
    return bullets[category] || [];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="flex justify-center mb-4 sm:mb-6">
            <img 
              src={logo} 
              alt="משעול החיים" 
              className="h-20 sm:h-24 md:h-32 w-auto object-contain"
              loading="eager"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-primary px-2">
            מסע הזיכרון
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            מקום לזיכרון, סיפור חיים והנצחה – כאן אנחנו שומרים על הזיכרונות היקרים
          </p>
        </div>

        {/* Memory Garden Section */}
        {loading ? (
          <div className="text-center py-8 sm:py-12">
            <div className="text-lg sm:text-xl text-muted-foreground">טוען...</div>
          </div>
        ) : (
          <>
            {/* גן הזיכרון */}
            <div className="mb-6 sm:mb-8">
              {renderCategory('memory-garden')}
            </div>

            {/* אלבום זכרונות */}
            <div className="mb-8 sm:mb-12 md:mb-16">
              {renderCategory('memory-album')}
            </div>

            {/* סיפור חיים ומכתבים לעתיד */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12 md:mb-16">
              {renderCategory('life-story')}
              {renderCategory('future-letters')}
            </div>
          </>
        )}

        {/* Process Section */}
        <div className="bg-card rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center">התהליך שלנו</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-bold text-primary">1</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold mb-2">פגישת היכרות</h4>
              <p className="text-muted-foreground text-sm">
                אנחנו נפגש איתכם כדי להבין את הצרכים והרצונות שלכם
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-bold text-primary">2</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold mb-2">תיעוד ויצירה</h4>
              <p className="text-muted-foreground text-sm">
                צוות מקצועי ורגיש מתעד את הסיפורים והזיכרונות
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl font-bold text-primary">3</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold mb-2">מסירה והנצחה</h4>
              <p className="text-muted-foreground text-sm">
                קבלת התוצר הסופי ושימור לדורות הבאים
              </p>
            </div>
          </div>
        </div>

        {/* Thank You Section */}
        <div className="bg-card rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center text-primary">מילים מהלב של מי שנגעו בהם</h2>
          <p className="text-muted-foreground text-base sm:text-lg text-center mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            מכתבי תודה שהופכים את השליחות שלנו למשמעותית עוד יותר.
          </p>
          
          {testimonials.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-background/50 rounded-lg p-4 sm:p-6 border border-border">
                  <div className="mb-3 sm:mb-4">
                    <p className="text-muted-foreground italic leading-relaxed text-sm sm:text-base break-words">
                      "{testimonial.content}"
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-3 sm:pt-4 border-t border-border">
                    <span className="font-semibold text-primary text-sm sm:text-base">{testimonial.author_name}</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">{testimonial.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-card rounded-lg shadow-lg p-4 sm:p-6 md:p-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">רוצים להתחיל את מסע הזיכרון?</h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            אנחנו כאן כדי לעזור לכם ולמשפחתכם לשמר את הזיכרונות היקרים ביותר. צרו איתנו קשר והצוות שלנו יעזור לכם בכל שלב.
          </p>
          <Button asChild size="lg" className="font-bold w-full sm:w-auto min-h-[48px]">
            <a href="/contact">צור קשר עכשיו</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
