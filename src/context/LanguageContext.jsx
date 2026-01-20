import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

// Create the context
const LanguageContext = createContext();

// Storage key for persisting language preference
const LANGUAGE_KEY = 'cgc_language';

// Available languages
export const LANGUAGES = {
  PT: 'pt',
  EN: 'en',
};

/**
 * Language Provider Component
 */
export const LanguageProvider = ({ children }) => {
  // Initialize language from localStorage or default to Portuguese
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (saved && (saved === LANGUAGES.PT || saved === LANGUAGES.EN)) {
        return saved;
      }
    } catch (error) {
      console.error('Error reading language preference:', error);
    }
    return LANGUAGES.PT;
  });

  // Get current translations
  const t = translations[language] || translations[LANGUAGES.PT];

  // Change language and persist to localStorage
  const setLanguage = (newLanguage) => {
    if (newLanguage === LANGUAGES.PT || newLanguage === LANGUAGES.EN) {
      setLanguageState(newLanguage);
      try {
        localStorage.setItem(LANGUAGE_KEY, newLanguage);
      } catch (error) {
        console.error('Error saving language preference:', error);
      }
    }
  };

  // Toggle between languages
  const toggleLanguage = () => {
    const newLang = language === LANGUAGES.PT ? LANGUAGES.EN : LANGUAGES.PT;
    setLanguage(newLang);
  };

  // Check if current language is Portuguese
  const isPortuguese = language === LANGUAGES.PT;

  // Check if current language is English
  const isEnglish = language === LANGUAGES.EN;

  // Translation function with interpolation support
  const translate = (key, params = {}) => {
    // Split the key by dots to navigate nested objects
    const keys = key.split('.');
    let value = t;

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // Key not found, return the key itself
        return key;
      }
    }

    // If value is not a string, return the key
    if (typeof value !== 'string') {
      return key;
    }

    // Replace placeholders like {count} with actual values
    let result = value;
    for (const [param, val] of Object.entries(params)) {
      result = result.replace(new RegExp(`\\{${param}\\}`, 'g'), val);
    }

    return result;
  };

  const contextValue = {
    language,
    setLanguage,
    toggleLanguage,
    t,
    translate,
    isPortuguese,
    isEnglish,
    languages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * Custom hook to use language context
 */
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

/**
 * Custom hook for translations only
 */
export const useTranslation = () => {
  const { t, translate, language } = useLanguage();
  return { t, translate, language };
};

export default LanguageContext;
