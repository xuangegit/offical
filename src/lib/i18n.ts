// Simple i18n implementation for Next.js App Router
import en from '../../public/locales/en/common.json';
import zh from '../../public/locales/zh/common.json';
import zhTW from '../../public/locales/zh-TW/common.json';

const translations = {
  en,
  zh,
  'zh-TW': zhTW,
};

export type Locale = 'en' | 'zh' | 'zh-TW';

export const getTranslation = (locale: Locale = 'en') => {
  return (key: string, params: Record<string, any> = {}) => {
    // Split key by dots to navigate nested objects
    const keys = key.split('.');
    let translation: any = translations[locale];
    
    // Navigate through nested objects
    for (const k of keys) {
      if (translation && typeof translation === 'object' && k in translation) {
        translation = translation[k];
      } else {
        // Fallback to English if translation not found
        let fallback: any = translations.en;
        for (const fk of keys) {
          if (fallback && typeof fallback === 'object' && fk in fallback) {
            fallback = fallback[fk];
          } else {
            return key; // Return the key if no translation found
          }
        }
        translation = fallback;
        break;
      }
    }
    
    // Handle parameters in translations
    if (typeof translation === 'string') {
      let result = translation;
      Object.keys(params).forEach(param => {
        result = result.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
      });
      return result;
    }
    
    return translation || key;
  };
};

export const locales: Locale[] = ['en', 'zh', 'zh-TW'];
export const defaultLocale: Locale = 'en';

// Helper function to get locale from pathname
export const getLocaleFromPathname = (pathname: string): Locale => {
  // Check if pathname starts with a locale
  for (const locale of locales) {
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale;
    }
  }
  
  // Default to English
  return 'en';
};

// Helper function to remove locale prefix from path
export const getPathWithoutLocale = (pathname: string): string => {
  // Remove locale prefix if present
  for (const locale of locales) {
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.substring(locale.length + 2) || '/';
    } else if (pathname === `/${locale}`) {
      return '/';
    }
  }
  
  return pathname;
};

// Helper function to add locale prefix to path
export const getPathWithLocale = (pathname: string, locale: Locale): string => {
  // If locale is default, return path as is
  if (locale === 'en') {
    return pathname;
  }
  
  // If path is root, return locale path
  if (pathname === '/') {
    return `/${locale}`;
  }
  
  // Add locale prefix
  return `/${locale}${pathname}`;
};