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
    <section className="py-12 bg-background/50">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4" dir="rtl">
          {t.home.partnersTitle}
        </h2>
        <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto" dir="rtl">
          {t.home.partnersDescription}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-0.5 max-w-7xl mx-auto">
          {partners.map((partner) => (
            <div key={partner.id}>
              {partner.website_url ? (
                <a
                  href={partner.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-3 h-28 bg-card rounded-lg hover:shadow-lg transition-shadow"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-24 max-w-full object-contain transition-all"
                  />
                </a>
              ) : (
                <div className="flex items-center justify-center p-3 h-28 bg-card rounded-lg">
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="max-h-24 max-w-full object-contain transition-all"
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
