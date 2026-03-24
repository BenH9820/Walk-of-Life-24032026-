import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function WhatsAppButton() {
  const { language } = useLanguage();
  
  const messages = {
    he: 'שלום, אני מעוניין/ת לקבל מידע נוסף',
    en: 'Hello, I would like to receive more information',
    ru: 'Здравствуйте, я хотел бы получить дополнительную информацию',
    ar: 'مرحبا، أود الحصول على مزيد من المعلومات',
    fr: 'Bonjour, je souhaiterais recevoir plus d\'informations'
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '972515585368'; // +972-51-558-5368 formatted for WhatsApp
    const message = encodeURIComponent(messages[language as keyof typeof messages] || messages.he);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      style={{ animation: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
    </button>
  );
}
