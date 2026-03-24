import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo-moments.jpg';
import jeanBernardKaplanImg from '@/assets/jean-bernard-kaplan-2.jpg';
import joelHochbergImg from '@/assets/joel-hochberg-new.png';
import robertGoldishImg from '@/assets/robert-goldish-2.jpg';
import joeRobbinsImg from '@/assets/joe-robbins-2.png';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';

interface InspirationStory {
  id: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: string | null;
}

export default function MyLifeInspiration() {
  const { t, language } = useLanguage();
  const [stories, setStories] = useState<InspirationStory[]>([]);
  const [loading, setLoading] = useState(true);
  // Using local images for life inspiration tributes

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('memory_stories')
        .select('*')
        .eq('category', 'life-inspiration')
        .order('display_order', { ascending: true });

      if (error) throw error;
      
      // Map local images to stories based on name matching
      const storiesWithImages = (data || []).map(story => {
        const titleLower = story.title.toLowerCase();
        let imageUrl = story.media_url;
        
        if (titleLower.includes('jean') || titleLower.includes('bernard') || titleLower.includes('kaplan')) {
          imageUrl = jeanBernardKaplanImg;
        } else if (titleLower.includes('joel hochberg')) {
          imageUrl = joelHochbergImg;
        } else if (titleLower.includes('robert') && titleLower.includes('goldish')) {
          imageUrl = robertGoldishImg;
        } else if (titleLower.includes('joe') && titleLower.includes('robbins')) {
          imageUrl = joeRobbinsImg;
        }
        
        return {
          ...story,
          media_url: imageUrl
        };
      });
      
      setStories(storiesWithImages);
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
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
            {language === 'he' ? 'ההשראה מסיפור החיים שלי' : language === 'en' ? 'The Inspiration from My Life Story' : 'ההשראה מסיפור החיים שלי'}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 mb-2">
            Those special people influenced my life and gave me great inspiration
          </p>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 font-bold">
            אנשים מיוחדים שהשפיעו על חיי והשאירו חותם עמוק
          </p>
          <p className="text-base sm:text-lg md:text-xl text-primary font-medium tracking-wider mt-4">
            לזכרם | In Memory
          </p>
        </div>

        {/* Stories Section */}
        {loading ? (
          <div className="text-center py-8 sm:py-12">
            <div className="text-lg sm:text-xl text-muted-foreground">טוען...</div>
          </div>
        ) : stories.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <div className="text-lg sm:text-xl text-muted-foreground">אין סיפורים זמינים כרגע</div>
          </div>
        ) : (
          (() => {
            const orderedStories = language === 'he' ? [...stories].reverse() : stories;
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12 md:mb-16" dir={language === 'en' ? 'ltr' : 'rtl'}>
                {orderedStories.map((story) => (
                  <div key={story.id} className="bg-card rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                    {story.media_url && (
                      <div className="aspect-square bg-muted overflow-hidden">
                        <img 
                          src={story.media_url} 
                          alt={story.title}
                          className={`w-full h-full object-cover transition-transform duration-300 hover:scale-110 ${
                            story.title.toLowerCase().includes('jean') || story.title.toLowerCase().includes('bernard') || story.title.toLowerCase().includes('kaplan')
                              ? 'object-[center_35%]'
                              : story.title.toLowerCase().includes('joel hochberg') 
                              ? 'object-top' 
                              : story.title.toLowerCase().includes('robert') && story.title.toLowerCase().includes('goldish')
                              ? 'object-[center_40%]'
                              : story.title.toLowerCase().includes('joe') && story.title.toLowerCase().includes('robbins')
                              ? 'object-[center_45%]'
                              : 'object-center'
                          }`}
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl mb-3 text-center" dir="ltr">
                        {(() => {
                          const titleLower = story.title.toLowerCase();
                          if (titleLower.includes('jean') && titleLower.includes('bernard') && titleLower.includes('kaplan')) {
                            return (
                              <>
                                <div className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide">JEAN AND DR. BERNARD KAPLAN</div>
                                <span className="block text-sm font-normal mt-1">
                                  Alexandria, Louisiana 1971-1975
                                </span>
                              </>
                            );
                          } else if (titleLower.includes('joel') && titleLower.includes('hochberg')) {
                            return (
                              <>
                                <div className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide">JOEL HOCHBERG</div>
                                <span className="block text-sm font-medium mt-1">My Dear friend, Advisor and Visionary</span>
                                <span className="block text-sm font-normal mt-1">
                                  North Miami, Florida 1981-2023
                                </span>
                              </>
                            );
                          } else if (titleLower.includes('joseph') && titleLower.includes('robbins')) {
                            return (
                              <>
                                <div className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide">JOSEPH (JOE) ROBBINS</div>
                                <span className="block text-sm font-medium mt-1">My Boss and My closest business mentor</span>
                                <span className="block text-sm font-normal mt-1">
                                  Chicago, Illinois 1977-2006
                                </span>
                              </>
                            );
                          } else if ((titleLower.includes('robert') || titleLower.includes('selma')) && titleLower.includes('goldish')) {
                            return (
                              <>
                                <div className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide">SELMA AND DR. ROBERT (BOB) GOLDISH</div>
                                <span className="block text-sm font-medium mt-1">Physician, Musician, Leader</span>
                                <span className="block text-sm font-normal mt-1">
                                  Duluth, Minnesota 1985-2017
                                </span>
                              </>
                            );
                          }
                          return story.title;
                        })()}
                      </h3>
                      <p className="text-muted-foreground text-sm sm:text-base whitespace-pre-wrap break-words text-left" dir="ltr">
                        {story.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()
        )}

        {/* CTA Section */}
        <div className="bg-card rounded-lg shadow-lg p-4 sm:p-6 md:p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-8 w-8 text-primary" />
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            {language === 'he' ? 'רוצים לשתף את הסיפור שלכם?' : language === 'en' ? 'Want to share your story?' : 'רוצים לשתף את הסיפור שלכם?'}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            {language === 'he' ? 'אנחנו כאן כדי לעזור לכם להנציח את הזיכרונות והסיפורים החשובים בחייכם. צרו איתנו קשר והצוות שלנו יעזור לכם.' : language === 'en' ? 'We are here to help you preserve the important memories and stories in your life. Contact us and our team will help you.' : 'אנחנו כאן כדי לעזור לכם להנציח את הזיכרונות והסיפורים החשובים בחייכם. צרו איתנו קשר והצוות שלנו יעזור לכם.'}
          </p>
          <Button asChild size="lg" className="font-bold w-full sm:w-auto min-h-[48px]">
            <a href="/contact">
              {language === 'he' ? 'צור קשר עכשיו' : language === 'en' ? 'Contact Us Now' : 'צור קשר עכשיו'}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
