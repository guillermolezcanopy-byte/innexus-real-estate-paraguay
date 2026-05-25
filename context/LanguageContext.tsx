import React, { createContext, useContext, useState, ReactNode } from 'react';
import { translations } from '../translations';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('innexus_language');
    if (savedLanguage === 'es' || savedLanguage === 'en') {
      return savedLanguage;
    }
    
    if (typeof navigator !== 'undefined' && navigator.language) {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('es')) {
        return 'es';
      }
      return 'en';
    }
    
    return 'es';
  });

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const newLang = prev === 'es' ? 'en' : 'es';
      localStorage.setItem('innexus_language', newLang);
      return newLang;
    });
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let current: any = translations[language];

    for (const k of keys) {
      if (current && typeof current === 'object' && k in current) {
        current = current[k];
      } else {
        // Fallback to Spanish if key not found in English
        let fallback: any = translations['es'];
        for (const fbK of keys) {
          if (fallback && typeof fallback === 'object' && fbK in fallback) {
            fallback = fallback[fbK];
          } else {
            return key; // If not even in Spanish, return key
          }
        }
        return typeof fallback === 'string' ? fallback : key;
      }
    }

    return typeof current === 'string' ? current : key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
