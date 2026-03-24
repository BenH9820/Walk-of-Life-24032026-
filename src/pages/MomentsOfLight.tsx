import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Heart, Star, Play } from 'lucide-react';
import logo from '@/assets/logo-moments.jpg';
import thankYouImage from '@/assets/thank-you-kimberly-new.jpg';
import interviewPhoto from '@/assets/103fm-interview-photo.png';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';

interface Story {
  id: string;
  title: string;
  description: string;
  media_url: string | null;
  media_type: string | null;
  date: string;
  icon_color: string;
}

const iconColorMap: Record<string, string> = {
  red: 'text-red-500',
  yellow: 'text-yellow-500',
  purple: 'text-purple-500',
  blue: 'text-blue-500',
  green: 'text-green-500',
};

export default function MomentsOfLight() {
  const { t } = useLanguage();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const { data, error } = await supabase
        .from('moments_stories')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setStories(data || []);
    } catch (error) {
      console.error('Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src={logo} 
              alt="משעול החיים" 
              className="h-24 md:h-32 w-auto object-contain"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            {t.momentsOfLight.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.momentsOfLight.subtitle}
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <div className="text-xl text-muted-foreground">{t.momentsOfLight.loading}</div>
            </div>
          ) : stories.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-xl text-muted-foreground">{t.momentsOfLight.noStories}</div>
            </div>
          ) : (
            stories.map((story) => (
              <div key={story.id} className="bg-card rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                {story.media_url && (
                  <div className="mb-4">
                  {story.media_type === 'video' ? (
                      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                        <video 
                          src={story.media_url} 
                          className="absolute inset-0 w-full h-full object-contain"
                          controls
                          preload="auto"
                          playsInline
                          muted
                          crossOrigin="anonymous"
                          style={{ backgroundColor: '#000' }}
                        >
                          הדפדפן שלך לא תומך בהצגת וידאו
                        </video>
                      </div>
                    ) : story.media_type === 'image' ? (
                      <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                        <img 
                          src={story.media_url} 
                          alt={story.title}
                          className="w-full h-full object-cover object-[center_20%]"
                        />
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <a 
                          href={story.media_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 rounded-lg p-6 transition-colors group"
                        >
                          <Play className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                          <span className="text-foreground font-bold animate-pulse">להאזנה לראיון</span>
                        </a>
                        <img 
                          src={interviewPhoto} 
                          alt="תמונה מהראיון"
                          className="w-full rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  {story.icon_color === 'red' && <Heart className={`h-6 w-6 ${iconColorMap[story.icon_color]}`} />}
                  {story.icon_color === 'yellow' && <Star className={`h-6 w-6 ${iconColorMap[story.icon_color]}`} />}
                  {story.icon_color === 'purple' && <Sparkles className={`h-6 w-6 ${iconColorMap[story.icon_color]}`} />}
                  {story.icon_color === 'blue' && <Heart className={`h-6 w-6 ${iconColorMap[story.icon_color]}`} />}
                  {story.icon_color === 'green' && <Heart className={`h-6 w-6 ${iconColorMap[story.icon_color]}`} />}
                  <h3 className="text-xl font-semibold">{story.title}</h3>
                </div>
                
                <p className="text-muted-foreground mb-4">
                  {story.description}
                </p>
                
                <span className="text-sm text-primary font-medium">{story.date}</span>
              </div>
            ))
          )}
        </div>

        {/* Thank You Section */}
        <div className="bg-primary/5 rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-primary">{t.momentsOfLight.thankYouTitle}</h2>
          <div className="max-w-[280px] mx-auto">
            <div className="bg-card rounded-lg shadow-lg overflow-hidden">
              <img 
                key={thankYouImage}
                src={thankYouImage} 
                alt="תודה לקימברלי קלארך"
                className="w-full h-auto max-h-[200px] object-contain"
              />
              <div className="p-6 text-center">
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src="/partners/kimberly-clark-logo.png" 
                    alt="Kimberly Clark"
                    className="h-12 w-auto object-contain"
                  />
                  <p className="text-lg text-muted-foreground font-bold">
                    תודה לחברת קימברלי קלארך ישראל על תרומתה למטופל
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-primary/5 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">{t.momentsOfLight.shareTitle}</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {t.momentsOfLight.shareDesc}
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            {t.momentsOfLight.contactToShare}
          </a>
        </div>
      </div>
    </div>
  );
}