import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, languages } from '@/i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.he;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('wol-language');
    return (saved as Language) || 'he';
  });

  const currentLang = languages.find(l => l.code === language) || languages[0];

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('wol-language', lang);
  };

  useEffect(() => {
    document.documentElement.setAttribute('dir', currentLang.dir);
    document.documentElement.setAttribute('lang', language);
  }, [language, currentLang.dir]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        dir: currentLang.dir,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
