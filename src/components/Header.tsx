import { Link, useLocation } from 'react-router-dom';
import { Heart, Star, Download, ShoppingCart, Home, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { LanguageSelector } from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
          {/* Right Section - Make a Wish Button + Burger Menu */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Burger Menu - Mobile Only */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="xl:hidden h-10 w-10 p-0">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <SheetHeader className="flex flex-row-reverse items-center justify-between">
                  <SheetTitle className="text-right">{language === 'he' ? 'תפריט' : language === 'ar' ? 'قائمة' : language === 'ru' ? 'Меню' : 'Menu'}</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-6">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.home}
                  </Link>
                  <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.about}
                  </Link>
                  <Link to="/store" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    {language === 'he' ? 'משעול הלב' : 'Store'}
                  </Link>
                  <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.services}
                  </Link>
                  <Link to="/volunteers" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.volunteers}
                  </Link>
                  <Link to="/patient-info" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.patientInfo}
                  </Link>
                  <Link to="/palliative-care" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.palliativeCare}
                  </Link>
                  <Link to="/family-info" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.familyInfo}
                  </Link>
                  <Link to="/newsletter" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.newsletter}
                  </Link>
                  <Link to="/moments-of-light" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.momentsOfLight}
                  </Link>
                  <Link to="/memory-journey" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.memoryJourney}
                  </Link>
                  <Link to="/my-life-inspiration" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b bg-purple-50 dark:bg-purple-950 rounded-md px-2">
                    {language === 'he' ? 'ההשראה מסיפור החיים שלי' : language === 'en' ? 'My Life Inspiration' : 'ההשראה מסיפור החיים שלי'}
                  </Link>
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium hover:text-primary transition-colors py-2 border-b">
                    {t.nav.contact}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
            
            {/* Make a Wish Button */}
            <Button asChild size="sm" className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm px-4 py-2 shadow-md hover:shadow-lg transition-all whitespace-nowrap hover:scale-105">
              <Link to="/my-wish" className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span>{t.nav.myWish}</span>
              </Link>
            </Button>
          </div>

          {/* Center Section - Logo (visible on mobile) */}
          <div className="flex-1 flex justify-center xl:hidden">
            <Link to="/">
              <img src={getLogo()} alt="Logo" className="h-10 sm:h-12" />
            </Link>
          </div>

          {/* Center Section - Main Navigation (Desktop) */}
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
            <Link to="/my-life-inspiration" className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap px-1.5 py-1 bg-purple-50 dark:bg-purple-950 rounded-md">
              {language === 'he' ? 'ההשראה מסיפור החיים שלי' : language === 'en' ? 'My Life Inspiration' : 'ההשראה מסיפור החיים שלי'}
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