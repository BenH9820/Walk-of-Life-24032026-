import { Link, useLocation } from 'react-router-dom';
import { Heart, Star, Download, ShoppingCart, Home, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { LanguageSelector } from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import logoHeader from '@/assets/logo-header.png';
import logoArabic from '@/assets/logo-arabic.png';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
  }>;
}

export function Header() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollYRef = useRef(0);
  const isHomePage = location.pathname === '/';
  
  // Select logo based on language
  const getLogo = () => {
    if (language === 'ar') {
      return logoArabic;
    }
    return logoHeader;
  };

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Lock scroll when menu is open (avoid body position:fixed which can clip overlays on iOS)
  useEffect(() => {
    if (mobileMenuOpen) {
      scrollYRef.current = window.scrollY;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      window.scrollTo(0, scrollYRef.current);
    }
    
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);
  
  useEffect(() => {
    // Check if already installed
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches;
    if (!isInstalled) {
      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
        setShowInstallButton(true);
      };
      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      return () => {
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      };
    }
  }, []);
  
  // Handle menu open with touch support for iOS
  const handleOpenMenu = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setMobileMenuOpen(true);
  };
  
  // Handle menu close with touch support for iOS
  const handleCloseMenu = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setMobileMenuOpen(false);
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstallButton(false);
      toast({
        title: t.home.installSuccess || '🎉 האפליקציה הותקנה בהצלחה!'
      });
    }
    setDeferredPrompt(null);
  };

  return (
    <header 
      className={`fixed top-0 z-50 w-full pt-safe px-safe transition-all duration-300 bg-white ${
        isScrolled 
          ? 'shadow-sm border-b' 
          : ''
      }`}
    >
      <div className="w-full px-3 sm:px-4 lg:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-3 md:gap-4" dir="ltr">
          
          {/* Logo - Always visible on the left (using dir="ltr" to ensure left positioning) */}
          <Link to="/" className="shrink-0">
            <img 
              src={getLogo()} 
              alt="משעול החיים" 
              className="h-9 sm:h-11 md:h-12 w-auto object-contain"
            />
          </Link>
          
          {/* Default State (not scrolled) */}
          {!isScrolled && (
            <div className="flex items-center gap-2 sm:gap-3 flex-1 justify-end">
              {/* CTA buttons - responsive sizing */}
              <div className="hidden md:flex items-center gap-2">
                {/* Donate CTA Button */}
                <Button asChild size="sm" className="bg-teal-400 hover:bg-teal-500 text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105 rounded-lg">
                  <Link to="/donate" className="flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-red-500 text-red-500" />
                    <span>{t.nav.donate}</span>
                  </Link>
                </Button>
                
                {/* Make a Wish CTA Button */}
                <Button asChild size="sm" className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105 rounded-lg">
                  <Link to="/my-wish" className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400 flex-shrink-0" />
                    <span>{t.nav.myWish}</span>
                  </Link>
                </Button>
              </div>
              
              {/* Language Selector - hidden on smallest screens */}
              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
              
              {/* Burger Menu Icon - Always visible and prominent */}
              <button 
                onClick={handleOpenMenu}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  handleOpenMenu();
                }}
                className="h-11 w-11 sm:h-12 sm:w-12 p-0 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 text-primary rounded-xl flex items-center justify-center select-none touch-manipulation transition-all border-2 border-primary/30 shadow-sm"
                aria-label="Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                style={{ 
                  WebkitTapHighlightColor: 'transparent', 
                  touchAction: 'manipulation',
                  WebkitUserSelect: 'none',
                  userSelect: 'none',
                }}
              >
                <Menu className="h-6 w-6 sm:h-7 sm:w-7 pointer-events-none" />
              </button>
            </div>
          )}

          {/* Scrolled State - Show menu icon on mobile, full nav on desktop */}
          {isScrolled && (
            <>
              {/* Mobile: Show menu icon */}
              <div className="flex items-center gap-2 md:hidden ml-auto">
                <div className="hidden sm:block">
                  <LanguageSelector />
                </div>
                <button 
                  onClick={handleOpenMenu}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    handleOpenMenu();
                  }}
                  className="h-10 w-10 p-0 bg-foreground/10 hover:bg-foreground/20 active:bg-foreground/30 text-foreground rounded-lg flex items-center justify-center select-none touch-manipulation transition-all border border-foreground/20"
                  aria-label="Menu"
                  aria-expanded={mobileMenuOpen}
                  style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
                >
                  <Menu className="h-5 w-5 pointer-events-none" />
                </button>
              </div>
              
              {/* Desktop: Full navigation */}
              <nav className="hidden md:flex items-center gap-x-1 lg:gap-x-2 w-full overflow-x-auto scrollbar-hide">
                <Link to="/" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.home}
                </Link>
                <Link to="/about" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.about}
                </Link>
                <Link to="/volunteers" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.volunteers}
                </Link>
                <Link to="/patient-info" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.patientInfo}
                </Link>
                <Link to="/palliative-care" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.palliativeCare}
                </Link>
                <Link to="/family-info" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.familyInfo}
                </Link>
                <Link to="/newsletter" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.newsletter}
                </Link>
                <Link to="/contact" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center">
                  {t.nav.contact}
                </Link>
                <Link to="/store" className="text-xs lg:text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-2 flex items-center gap-1">
                  <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                  {language === 'he' ? 'חנות' : 'Store'}
                </Link>
                <Link 
                  to="/donate"
                  className="text-xs lg:text-sm font-semibold hover:text-primary transition-colors whitespace-nowrap px-2 py-1.5 flex items-center gap-1 bg-yellow-100 dark:bg-yellow-950 rounded-md hover:bg-yellow-200 dark:hover:bg-yellow-900"
                >
                  <Heart className="h-3 w-3 sm:h-4 sm:w-4 fill-red-600 text-red-600" />
                  {language === 'he' ? 'תרומה' : 'Donate'}
                </Link>
                
                <div className="flex-1 min-w-2" />
                <LanguageSelector />
              </nav>
            </>
          )}
          
          {/* Mobile Menu Portal - rendered outside the header for proper z-index */}
          {mobileMenuOpen && createPortal(
            <div 
              id="mobile-menu"
              className="fixed inset-0 z-[99999]" 
              style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, height: '100%', width: '100%' }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Backdrop */}
              <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={handleCloseMenu}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  handleCloseMenu();
                }}
                style={{ touchAction: 'none' }}
              />
              
              {/* Menu Panel */}
              <div 
                className="absolute top-0 right-0 h-full w-[90vw] max-w-[340px] bg-white shadow-2xl border-l-2 border-primary/20 animate-in slide-in-from-right duration-300"
                style={{ 
                  overflowY: 'auto',
                  WebkitOverflowScrolling: 'touch',
                  paddingBottom: 'calc(120px + env(safe-area-inset-bottom, 20px))',
                  height: '100dvh',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-3 py-3 sm:px-4 sm:py-4 pt-safe flex items-center justify-between z-10 shadow-sm">
                  <button 
                    onClick={handleCloseMenu}
                    onTouchEnd={(e) => {
                      e.preventDefault();
                      handleCloseMenu();
                    }}
                    className="rounded-full p-2.5 sm:p-3 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-all select-none touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
                    style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700 pointer-events-none" />
                  </button>
                  <span className="text-base sm:text-lg font-bold text-gray-800">
                    {language === 'he' ? 'תפריט' : language === 'ar' ? 'قائمة' : language === 'ru' ? 'Меню' : language === 'fr' ? 'Menu' : language === 'am' ? 'ማውጫ' : 'Menu'}
                  </span>
                  {/* Language Selector in mobile menu */}
                  <div className="flex-shrink-0">
                    <LanguageSelector />
                  </div>
                </div>
                
                {/* Menu Items - Touch optimized with proper spacing */}
                <nav className="flex flex-col p-3 sm:p-4 pb-24 gap-1">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.home}
                  </Link>
                  <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.about}
                  </Link>
                  <Link to="/store" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg flex items-center gap-2 text-sm sm:text-base touch-manipulation min-h-[48px]">
                    <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                    {language === 'he' ? 'חנות' : 'Store'}
                  </Link>
                  <Link 
                    to="/donate"
                    onClick={() => setMobileMenuOpen(false)} 
                    className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 flex items-center gap-2 bg-yellow-50 text-gray-800 font-semibold rounded-lg my-1 text-sm sm:text-base touch-manipulation min-h-[48px]"
                  >
                    <Heart className="h-4 w-4 sm:h-5 sm:w-5 fill-red-600 text-red-600 flex-shrink-0" />
                    {language === 'he' ? 'תרומה לעמותה' : 
                     language === 'ar' ? 'تبرع للجمعية' : 
                     language === 'ru' ? 'Пожертвовать организации' : 
                     language === 'fr' ? 'Faire un don à la Fondation' :
                     'Donate to the Foundation'}
                  </Link>
                  <Link to="/volunteers" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.volunteers}
                  </Link>
                  <Link to="/patient-info" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.patientInfo}
                  </Link>
                  <Link to="/palliative-care" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.palliativeCare}
                  </Link>
                  <Link to="/family-info" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.familyInfo}
                  </Link>
                  <Link to="/newsletter" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.newsletter}
                  </Link>
                  <Link to="/moments-of-light" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.momentsOfLight}
                  </Link>
                  <Link to="/memory-journey" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.memoryJourney}
                  </Link>
                  <Link to="/my-life-inspiration" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 bg-purple-50 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {language === 'he' ? 'ההשראה מסיפור החיים שלי' : language === 'en' ? 'My Life Inspiration' : 'ההשראה מסיפור החיים שלי'}
                  </Link>
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 text-gray-800 font-medium rounded-lg text-sm sm:text-base touch-manipulation min-h-[48px] flex items-center">
                    {t.nav.contact}
                  </Link>
                  <Link to="/staff/login" onClick={() => setMobileMenuOpen(false)} className="py-3.5 sm:py-4 px-3 sm:px-4 border-b border-gray-100 hover:bg-primary/10 active:bg-primary/20 text-primary font-bold rounded-lg text-sm sm:text-base bg-primary/5 touch-manipulation min-h-[48px] flex items-center">
                    {language === 'he' ? '🔐 כניסה לאינטרנט צוות' : 
                     language === 'ar' ? '🔐 تسجيل دخول الموظفين' : 
                     language === 'ru' ? '🔐 Вход для сотрудников' : 
                     language === 'fr' ? '🔐 Connexion du personnel' :
                     '🔐 Staff Intranet Login'}
                  </Link>
                </nav>
              </div>
            </div>,
            document.body
          )}
        </div>
      </div>
    </header>
  );
}
