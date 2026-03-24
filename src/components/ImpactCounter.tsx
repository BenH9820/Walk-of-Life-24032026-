import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Users, Star, Ambulance } from 'lucide-react';

const counters = [
  { icon: Users, targetHe: 'משפחות לוו', targetEn: 'Families Accompanied', value: 1200, suffix: '+' },
  { icon: Star, targetHe: 'משאלות הוגשמו', targetEn: 'Wishes Fulfilled', value: 50, suffix: '+' },
  { icon: Ambulance, targetHe: 'הסעות רפואיות', targetEn: 'Medical Transports', value: 800, suffix: '+' },
  { icon: Heart, targetHe: 'מתנדבים פעילים', targetEn: 'Active Volunteers', value: 130, suffix: '+' },
];

const labels: Record<string, { families: string; wishes: string; transports: string; volunteers: string }> = {
  he: { families: 'משפחות לוו', wishes: 'משאלות הוגשמו', transports: 'הסעות רפואיות', volunteers: 'מתנדבים פעילים' },
  en: { families: 'Families Accompanied', wishes: 'Wishes Fulfilled', transports: 'Medical Transports', volunteers: 'Active Volunteers' },
  ru: { families: 'Семей получили помощь', wishes: 'Желаний исполнено', transports: 'Медицинских перевозок', volunteers: 'Активных волонтёров' },
  ar: { families: 'عائلات تمت مرافقتها', wishes: 'أمنيات تحققت', transports: 'عمليات نقل طبية', volunteers: 'متطوعين نشطين' },
  fr: { families: 'Familles accompagnées', wishes: 'Souhaits réalisés', transports: 'Transports médicaux', volunteers: 'Bénévoles actifs' },
};

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl md:text-5xl font-black tabular-nums text-primary">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function ImpactCounter() {
  const { language } = useLanguage();
  const lang = labels[language] || labels.he;
  const labelList = [lang.families, lang.wishes, lang.transports, lang.volunteers];

  return (
    <section className="py-10 sm:py-14 bg-gradient-to-b from-primary/5 to-background">
      <div className="container px-5 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-8 sm:mb-10" style={{ color: '#581c87' }}>
          {language === 'en' ? 'Our Impact' : language === 'ru' ? 'Наше влияние' : language === 'ar' ? 'تأثيرنا' : language === 'fr' ? 'Notre impact' : 'ההשפעה שלנו'}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {counters.map((counter, i) => {
            const Icon = counter.icon;
            return (
              <div key={i} className="text-center bg-white rounded-xl p-5 sm:p-6 shadow-md border border-primary/10">
                <Icon className="h-8 w-8 mx-auto mb-3 text-primary/70" />
                <AnimatedNumber target={counter.value} suffix={counter.suffix} />
                <p className="text-xs sm:text-sm font-semibold text-muted-foreground mt-2">
                  {labelList[i]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
