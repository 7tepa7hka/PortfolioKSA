import { createContext, useCallback, useMemo, useState } from 'react';
import { translations } from '../data/translations';

const STORAGE_KEY = 'sultan-portfolio-lang';
const SUPPORTED = ['en', 'ru', 'uz'];

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored)) return stored;

  const browserLang = window.navigator.language?.slice(0, 2);
  if (browserLang && SUPPORTED.includes(browserLang)) return browserLang;

  return 'en';
}

export const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = useCallback((lang) => {
    if (!SUPPORTED.includes(lang)) return;
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore storage errors (private mode, etc.) */
    }
    document.documentElement.setAttribute('lang', lang);
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language, setLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
