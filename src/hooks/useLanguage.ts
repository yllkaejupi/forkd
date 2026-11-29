import { useEffect, useState } from 'react';
import { getCurrentLanguage, LANGUAGE_EVENT } from '../../js/i18n/language.js';

// Gives a component the current language and re-renders it
// whenever the EN / SQ buttons switch the language.
export function useLanguage() {
  const [language, setLanguage] = useState(getCurrentLanguage());

  useEffect(() => {
    const updateLanguage = () => setLanguage(getCurrentLanguage());

    window.addEventListener(LANGUAGE_EVENT, updateLanguage);

    // Cleanup: React runs this when the component is removed
    return () => window.removeEventListener(LANGUAGE_EVENT, updateLanguage);
  }, []);

  return language;
}