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

  return (
    <DropdownMenu>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all gap-2 font-semibold hover:scale-105 shadow-sm"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline text-xs">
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
      <DropdownMenuContent align="end" className="min-w-[150px] z-[100]">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`cursor-pointer ${
              language === lang.code ? 'bg-primary/20 font-bold text-primary' : ''
            }`}
          >
            <span className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              {lang.name}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
