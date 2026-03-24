import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useLanguage } from '@/contexts/LanguageContext';
import { languages } from '@/i18n/translations';

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  
  const currentLanguage = languages.find(l => l.code === language);

  const handleLanguageChange = (langCode: string) => {
    console.log('Attempting to change language to:', langCode);
    console.log('Current language:', language);
    setLanguage(langCode as any);
    console.log('Language change called');
  };

  return (
    <DropdownMenu>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm"
                className="bg-transparent hover:bg-foreground/10 text-foreground transition-all gap-1 font-medium hover:scale-105 px-2 py-1.5 h-auto min-h-[36px] sm:min-h-[40px]"
              >
                <Globe className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold uppercase">
                  {language}
                </span>
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>
              {language === 'he' ? 'בחר שפה / Select language' : 
               language === 'ru' ? 'Выберите язык / Select language' :
               language === 'ar' ? 'اختر اللغة / Select language' :
               language === 'fr' ? 'Choisir la langue / Select language' :
               language === 'am' ? 'ቋንቋ ይምረጡ / Select language' :
               'Select language'}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DropdownMenuContent align="end" className="min-w-[180px] z-[100] bg-background border-2 border-border shadow-xl">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`cursor-pointer py-3 px-4 text-base hover:bg-accent focus:bg-accent ${
              language === lang.code ? 'bg-primary/20 font-bold text-primary' : ''
            }`}
          >
            <span className="flex items-center gap-3">
              <Globe className="h-5 w-5" />
              <span className="font-semibold">{lang.name}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
