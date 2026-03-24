import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';

interface Partner {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  display_order: number;
}

export default function PartnerLogos() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const { data, error } = await supabase
        .from('partner_organizations')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setPartners(data || []);
    } catch (error) {
      // Silently fail - partners are optional
    } finally {
      setLoading(false);
    }
  };

  if (loading || partners.length === 0) {
    return null;
  }

  return (
    <section className="pt-2 sm:pt-3 pb-0 bg-background/50">
      <div className="container px-2 sm:px-3">
        <h2 className="text-xs sm:text-sm md:text-base font-bold text-center mb-1 sm:mb-1.5" dir="rtl">
          {t.home.partnersTitle}
        </h2>
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 xl:grid-cols-14 gap-0.5 max-w-4xl mx-auto">
          {partners.map((partner) => (
            <div key={partner.id}>
              {partner.website_url ? (
                <a
                  href={partner.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-1 h-7 sm:h-8 md:h-9 bg-card rounded hover:shadow-sm transition-shadow"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-5 sm:max-h-6 md:max-h-7 max-w-full object-contain transition-all"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-center p-1 h-7 sm:h-8 md:h-9 bg-card rounded">
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-5 sm:max-h-6 md:max-h-7 max-w-full object-contain transition-all"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
