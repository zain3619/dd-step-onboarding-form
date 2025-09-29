import en from './en';
import fil from './fil';
import ceb from './ceb';
import mny from './mny';
import { LANGUAGES } from '@/contexts/LanguageContext';
import { useLanguage } from '@/contexts/LanguageContext';

const translations = {
  [LANGUAGES.EN]: en,
  [LANGUAGES.FIL]: fil,
  [LANGUAGES.CEB]: ceb,
  [LANGUAGES.MNY]: mny,
};

export function getTranslation(key, language) {
  if (!language || !translations[language]) {
    return translations[LANGUAGES.EN][key] || key;
  }
  
  return translations[language][key] || translations[LANGUAGES.EN][key] || key;
}

// t() function for t('english') style syntax
export function t(key) {
  // This is a client component function that must be used within components
  // It will throw an error if used outside of a component or in server components
  try {
    const { language } = useLanguage();
    return getTranslation(key, language);
  } catch (error) {
    console.error('t() function must be used within a client component wrapped by LanguageProvider');
    return key; // Fallback to the key itself
  }
}

export function getTranslations(language) {
  return translations[language] || translations[LANGUAGES.EN];
}

export default translations;