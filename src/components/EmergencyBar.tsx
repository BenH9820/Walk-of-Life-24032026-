
import { useLanguage } from '@/contexts/LanguageContext';
import { Ambulance, MessageCircle, Phone } from 'lucide-react';

const labels = {
  he: { mda: 'מד"א / איחוד הצלה', yossi: 'יוסי אמבולנס', whatsapp: 'וואטסאפ', call: 'חירום' },
  en: { mda: 'MDA / United Hatzalah', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Emergency' },
  ru: { mda: 'MDA / United Hatzalah', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Экстренный' },
  ar: { mda: 'MDA / إنقاذ متحد', yossi: 'يوسي إسعاف', whatsapp: 'واتساب', call: 'طوارئ' },
  fr: { mda: 'MDA / United Hatzalah', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Urgence' },
};

export default function EmergencyBar() {
  const { language } = useLanguage();
  const text = labels[language as keyof typeof labels] || labels.he;

  return (
    <div className="fixed top-[64px] left-0 right-0 z-40 bg-destructive/95 backdrop-blur-sm text-destructive-foreground shadow-lg xl:top-[72px]">
      <div className="container flex items-center justify-center gap-3 sm:gap-6 py-2 px-3 flex-wrap">
        <a
          href="tel:101"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:opacity-80 transition-opacity"
        >
          <Phone className="h-4 w-4" />
          <span>101 {text.mda}</span>
        </a>

        <a
          href="tel:*2356"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:opacity-80 transition-opacity"
        >
          <Ambulance className="h-4 w-4" />
          <span>{text.yossi} 2356*</span>
        </a>
        
        <a
          href="https://wa.me/972515585368"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:opacity-80 transition-opacity"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{text.whatsapp} 051-558-5368</span>
        </a>
        
        <a
          href="tel:+972515585368"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-bold hover:opacity-80 transition-opacity"
        >
          <Phone className="h-4 w-4" />
          <span>{text.call} 051-558-5368</span>
        </a>
      </div>
    </div>
  );
}
