import { useEffect, useState } from 'react';
import { ExternalLink, Pause, Play } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface NewsItem {
  id: string;
  title: string;
  url: string;
  display_order: number;
}

export default function NewsTicker() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchNews();
    
    // Subscribe to realtime changes
    const channel = supabase
      .channel('palliative_news_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'palliative_news',
        },
        () => {
          fetchNews();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    if (news.length === 0 || isPaused) return;

    console.log('Ticker auto-rotate started, news count:', news.length, 'current index:', currentIndex);

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % news.length;
        console.log('Ticker moving from', prev, 'to', nextIndex);
        return nextIndex;
      });
    }, 5000); // Change news every 5 seconds

    return () => clearInterval(interval);
  }, [news.length, isPaused]);

  const fetchNews = async () => {
    const { data, error } = await supabase
      .from('palliative_news')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching palliative news:', error);
      return;
    }

    if (data) {
      setNews(data);
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  if (news.length === 0) return null;

  const currentNews = news[currentIndex];

  return (
    <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-y border-border/50 overflow-hidden">
      <div className="container py-4">
        <div 
          className="flex items-center justify-center gap-6 animate-in fade-in slide-in-from-right-5 duration-700" 
          key={currentNews.id}
          style={{ animation: 'fade-in 0.7s ease-out, scale-in 0.5s ease-out' }}
        >
          <div className="flex items-center gap-3 shrink-0">
            <div className={`h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50 ${!isPaused && 'animate-pulse'}`} />
            <span className={`text-base font-bold text-primary uppercase tracking-wider font-heebo ${!isPaused && 'animate-pulse'}`}>
              חדש בטיפול הפליאטיבי
            </span>
          </div>
          
          <a
            href={currentNews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:text-primary transition-all group"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-lg font-semibold font-assistant text-foreground group-hover:text-primary group-hover:scale-105 transition-all">
              {currentNews.title}
            </span>
            <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={togglePause}
              className="p-1.5 rounded-full hover:bg-primary/10 transition-colors group"
              aria-label={isPaused ? 'המשך' : 'השהה'}
            >
              {isPaused ? (
                <Play className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
              ) : (
                <Pause className="h-4 w-4 text-primary group-hover:scale-110 transition-transform" />
              )}
            </button>
            
            <div className="flex gap-2">
              {news.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex 
                      ? 'w-8 bg-primary shadow-md shadow-primary/40' 
                      : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`הצג חדשה ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
