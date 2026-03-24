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
    <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-y border-border/30 overflow-hidden">
      <div className="container py-3">
        <div className="flex flex-col items-center gap-2">
          {/* News content row */}
          <div 
            className="flex items-center justify-center gap-3 animate-in fade-in duration-500" 
            key={currentNews.id}
          >
            <div className="flex items-center gap-2 shrink-0">
              <div className={`h-1.5 w-1.5 rounded-full bg-primary ${!isPaused && 'animate-pulse'}`} />
              <span className="text-lg font-semibold text-primary font-heebo">
                חדש
              </span>
            </div>
            
            <a
              href={currentNews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors group"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-lg font-medium font-assistant text-foreground group-hover:text-primary transition-colors">
                {currentNews.title}
              </span>
              <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            
            <button
              onClick={togglePause}
              className="p-1 rounded-full hover:bg-primary/10 transition-colors"
              aria-label={isPaused ? 'המשך' : 'השהה'}
            >
              {isPaused ? (
                <Play className="h-4 w-4 text-primary" />
              ) : (
                <Pause className="h-4 w-4 text-primary" />
              )}
            </button>
          </div>
          
          {/* Pagination dots - tiny */}
          <div className="flex gap-px">
            {news.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`rounded-full transition-all ${
                  idx === currentIndex 
                    ? 'w-1 h-px bg-primary' 
                    : 'w-px h-px bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`הצג חדשה ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
