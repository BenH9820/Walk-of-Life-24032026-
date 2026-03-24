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
                variant="outline" 
                size="default"
                className="border-2 border-primary bg-primary/10 hover:border-primary hover:bg-primary/20 transition-all gap-2 font-bold hover:scale-105 shadow-lg px-4 py-2 h-auto min-w-[120px]"
              >
                <Globe className="h-5 w-5 text-primary" />
                <span className="text-sm font-bold text-primary">
                  {currentLanguage?.name}
                </span>
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>
              {language === 'he' ? 'בחר שפה' : 
               language === 'ru' ? 'Выберите язык' :
               language === 'ar' ? 'اختر اللغة' :
               language === 'fr' ? 'Choisir la langue' :
               language === 'am' ? 'ቋንቋ ይምረጡ' :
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
