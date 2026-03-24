import { useState } from 'react';
import { Heart, X, Shield, Phone, MessageCircle, Ambulance } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const emergencyLabels = {
  he: { mda: 'מד"א', yossi: 'יוסי אמבולנס', whatsapp: 'וואטסאפ', call: 'חירום' },
  en: { mda: 'MDA', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Emergency' },
  ru: { mda: 'MDA', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Экстренный' },
  ar: { mda: 'MDA', yossi: 'يوسي إسعاف', whatsapp: 'واتساب', call: 'طوارئ' },
  fr: { mda: 'MDA', yossi: 'Yossi Ambulance', whatsapp: 'WhatsApp', call: 'Urgence' },
};

export default function SolidarityBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { language } = useLanguage();
  const text = emergencyLabels[language as keyof typeof emergencyLabels] || emergencyLabels.he;

  if (dismissed) return null;

  return (
    <div className="fixed top-[64px] left-0 right-0 z-40 xl:top-[72px]">
      {/* Single combined slim bar */}
      <div className="relative bg-gradient-to-r from-destructive via-destructive/95 to-destructive text-destructive-foreground overflow-hidden">
        <div className="container flex items-center justify-between py-0 px-3 sm:px-4 leading-none" style={{ height: '18px' }}>
          {/* Emergency contacts */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-1 justify-center text-[9px] sm:text-[11px]">
            <a href="tel:101" className="flex items-center gap-0.5 font-bold hover:opacity-80 transition-opacity whitespace-nowrap">
              <Phone className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>101 {text.mda}</span>
            </a>
            <span className="opacity-40">|</span>
            <a href="tel:*2356" className="flex items-center gap-0.5 font-bold hover:opacity-80 transition-opacity whitespace-nowrap">
              <Ambulance className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span>{text.yossi} 2356*</span>
            </a>
            <span className="opacity-40 hidden sm:inline">|</span>
            <a href="https://wa.me/972515585368" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-0.5 font-bold hover:opacity-80 transition-opacity whitespace-nowrap">
              <MessageCircle className="h-3 w-3" />
              <span>051-558-5368</span>
            </a>
          </div>

          {/* Close button */}
          <button
            onClick={() => setDismissed(true)}
            className="p-0.5 rounded-full hover:bg-white/10 transition-colors shrink-0 mr-0.5 rtl:mr-0 rtl:ml-0.5"
            aria-label="סגור"
          >
            <X className="h-2.5 w-2.5 sm:h-3 sm:w-3 opacity-70" />
          </button>
        </div>
      </div>

      {/* Solidarity message - proportional slim line */}
      <div className="relative bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 text-white overflow-hidden animate-[glow_4s_ease-in-out_infinite]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_6s_ease-in-out_infinite]" />
        <div className="container relative flex items-center justify-center gap-1.5 px-3 sm:px-4" style={{ height: '24px' }}>
          <Shield className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-300 animate-pulse shrink-0" />
          <p className="text-[10px] sm:text-xs font-semibold text-blue-100 text-center leading-tight animate-pulse">
            אנו מחבקים את כוחות צה״ל ומשפחותיהם ומייחלים לשלום על ישראל 💙
          </p>
          <Heart className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-red-400 animate-pulse shrink-0" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
    </div>
  );
}
