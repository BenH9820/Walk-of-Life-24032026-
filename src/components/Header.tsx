import { Link, useLocation } from 'react-router-dom';
import { Heart, Star, Download, ShoppingCart, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { LanguageSelector } from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import logoHebrew from '@/assets/logo-purple.png';
import logoEnglish from '@/assets/logo-english.png';
import logoRussian from '@/assets/logo-russian.png';
import logoArabic from '@/assets/logo-arabic.png';
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
  }>;
}
export function Header() {
  const {
    t,
    language
  } = useLanguage();
  const location = useLocation();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const isHomePage = location.pathname === '/';
  
  // Select logo based on language
  const getLogo = () => {
    switch(language) {
      case 'ar':
        return logoArabic;
      case 'en':
        return logoEnglish;
      case 'ru':
        return logoRussian;
      default:
        return logoHebrew;
    }
  };
  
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
  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const {
      outcome
    } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstallButton(false);
      toast({
        title: t.home.installSuccess || '🎉 האפליקציה הותקנה בהצלחה!'
      });
    }
    setDeferredPrompt(null);
  };
  return <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="w-full px-3 sm:px-4 lg:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-3">
          {/* Right Section - Logo + Make a Wish Button */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Logo - Links to Home */}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link to="/" className="flex items-center hover:opacity-80 transition-opacity group relative">
                    <img 
                      src={getLogo()} 
                      alt="Walk of Life Foundation" 
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="font-assistant">
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4" />
                    <span>
                      {language === 'he' ? 'חזרה לעמוד הבית' : language === 'ru' ? 'Вернуться на главную' : 'Back to Home'}
                    </span>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            {/* Make a Wish Button */}
            <Button asChild size="sm" className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm px-4 py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105">
              <Link to="/my-wish" className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{t.nav.myWish}</span>
              </Link>
            </Button>
          </div>

          {/* Center Section - Main Navigation */}
          <nav className="hidden xl:flex items-center gap-x-3 justify-center flex-1">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.home}
            </Link>
            <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.about}
            </Link>
            <Link to="/store" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1 flex items-center gap-1.5 bg-primary/10 rounded-md hover:bg-primary/20">
              <ShoppingCart className="h-4 w-4" />
              {language === 'he' ? 'משעול הלב' : 'Store'}
            </Link>
            <Link to="/services" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.services}
            </Link>
            <Link to="/volunteers" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.volunteers}
            </Link>
            <Link to="/patient-info" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.patientInfo}
            </Link>
            <Link to="/palliative-care" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.palliativeCare}
            </Link>
            <Link to="/family-info" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.familyInfo}
            </Link>
            <Link to="/newsletter" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.newsletter}
            </Link>
            <Link to="/moments-of-light" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.momentsOfLight}
            </Link>
            <Link to="/memory-journey" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.memoryJourney}
            </Link>
            <Link to="/contact" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1">
              {t.nav.contact}
            </Link>
          </nav>

          {/* Left Section - Language Selector + Home Button + Install + Donate Button */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Selector - First for visibility */}
            <LanguageSelector />
            
            {/* Home Button - Only show when not on home page */}
            {!isHomePage && <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm sm:text-base px-4 sm:px-6 py-2.5 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105 border-2 border-primary-foreground/20">
                <Link to="/" className="flex items-center gap-2">
                  <Home className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>
                    {language === 'he' ? 'חזרה לעמוד הבית' : language === 'ru' ? 'Вернуться на главную' : 'Back to Home'}
                  </span>
                </Link>
              </Button>}
            
            
            {/* Install Button */}
            {showInstallButton && <Button onClick={handleInstallClick} size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold text-sm px-3 py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105">
                <Download className="h-4 w-4 me-1.5" />
                <span className="hidden sm:inline">{t.home.installApp || 'התקן'}</span>
              </Button>}
            
            {/* Donate Button */}
            <Button asChild size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-sm px-4 py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap animate-pulse hover:animate-none hover:scale-105">
              <Link to="/donate" className="flex items-center gap-1.5">
                <Heart className="h-4 w-4 fill-red-600 text-red-600" />
                <span>{t.nav.donate}</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>;
}