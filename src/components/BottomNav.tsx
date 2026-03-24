import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, Menu, ShoppingCart, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function BottomNav() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t shadow-lg xl:hidden pb-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 4px)' }}>
      <div className="flex items-center justify-around h-16 sm:h-18 px-1 sm:px-2">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center flex-1 py-1.5 sm:py-2 transition-colors min-h-[48px] touch-manipulation ${
            isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary active:text-primary'
          }`}
        >
          <Home className="h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1" />
          <span className="text-[10px] sm:text-xs font-medium leading-tight">{language === 'he' ? 'בית' : language === 'ar' ? 'الرئيسية' : language === 'ru' ? 'Главная' : language === 'fr' ? 'Accueil' : 'Home'}</span>
        </Link>

        {/* Services */}
        <Link
          to="/services"
          className={`flex flex-col items-center justify-center flex-1 py-1.5 sm:py-2 transition-colors min-h-[48px] touch-manipulation ${
            isActive('/services') ? 'text-primary' : 'text-muted-foreground hover:text-primary active:text-primary'
          }`}
        >
          <Briefcase className="h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1" />
          <span className="text-[10px] sm:text-xs font-medium leading-tight">{language === 'he' ? 'שירותים' : language === 'ar' ? 'الخدمات' : language === 'ru' ? 'Услуги' : language === 'fr' ? 'Services' : 'Services'}</span>
        </Link>

        {/* Menu */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <button
              className="flex flex-col items-center justify-center flex-1 py-1.5 sm:py-2 text-muted-foreground hover:text-primary active:text-primary transition-colors min-h-[48px] touch-manipulation"
              aria-label="Menu"
            >
              <Menu className="h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1" />
              <span className="text-[10px] sm:text-xs font-medium leading-tight">{language === 'he' ? 'תפריט' : language === 'ar' ? 'قائمة' : language === 'ru' ? 'Меню' : language === 'fr' ? 'Menu' : 'Menu'}</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl">
            <SheetHeader className="pb-2">
              <SheetTitle className="text-center text-lg sm:text-xl">
                {language === 'he' ? 'תפריט ראשי' : language === 'ar' ? 'القائمة الرئيسية' : language === 'ru' ? 'Главное меню' : language === 'fr' ? 'Menu principal' : 'Main Menu'}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 mt-4 overflow-y-auto max-h-[calc(85vh-100px)] pb-8">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.home}
              </Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.about}
              </Link>
              <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.services}
              </Link>
              <Link to="/volunteers" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.volunteers}
              </Link>
              <Link to="/patient-info" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.patientInfo}
              </Link>
              <Link to="/palliative-care" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.palliativeCare}
              </Link>
              <Link to="/family-info" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.familyInfo}
              </Link>
              <Link to="/newsletter" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.newsletter}
              </Link>
              <Link to="/moments-of-light" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.momentsOfLight}
              </Link>
              <Link to="/memory-journey" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.memoryJourney}
              </Link>
              <Link to="/my-life-inspiration" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 bg-purple-50 dark:bg-purple-950 min-h-[48px] flex items-center touch-manipulation">
                {language === 'he' ? 'ההשראה מסיפור החיים שלי' : language === 'en' ? 'My Life Inspiration' : 'ההשראה מסיפור החיים שלי'}
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-base sm:text-lg font-medium hover:text-primary active:text-primary transition-colors py-3 sm:py-3.5 px-4 border-b rounded-lg hover:bg-muted active:bg-muted/80 min-h-[48px] flex items-center touch-manipulation">
                {t.nav.contact}
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Store */}
        <Link
          to="/store"
          className={`flex flex-col items-center justify-center flex-1 py-1.5 sm:py-2 transition-colors min-h-[48px] touch-manipulation ${
            isActive('/store') ? 'text-primary' : 'text-muted-foreground hover:text-primary active:text-primary'
          }`}
        >
          <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1" />
          <span className="text-[10px] sm:text-xs font-medium leading-tight">{language === 'he' ? 'חנות' : language === 'ar' ? 'متجر' : language === 'ru' ? 'Магазин' : language === 'fr' ? 'Boutique' : 'Store'}</span>
        </Link>

        {/* Donate */}
        <Link
          to="/donate"
          className={`flex flex-col items-center justify-center flex-1 py-1.5 sm:py-2 transition-colors min-h-[48px] touch-manipulation ${
            isActive('/donate') ? 'text-primary' : 'text-muted-foreground hover:text-primary active:text-primary'
          }`}
        >
          <Heart className={`h-5 w-5 sm:h-6 sm:w-6 mb-0.5 sm:mb-1 ${isActive('/donate') ? 'fill-primary' : ''}`} />
          <span className="text-[10px] sm:text-xs font-medium leading-tight">{language === 'he' ? 'תרומה' : language === 'ar' ? 'تبرع' : language === 'ru' ? 'Донат' : language === 'fr' ? 'Don' : 'Donate'}</span>
        </Link>
      </div>
    </nav>
  );
}
