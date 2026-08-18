import { createContext, useState, useCallback, useEffect } from 'react'
import translations from '../data/translations'
import { STORAGE_KEYS } from '../constants/appConstants'

const LanguageContext = createContext(null)

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState('en')

  // Load saved language on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE)
    if (saved && translations[saved]) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = useCallback((langCode) => {
    if (translations[langCode]) {
      setLanguageState(langCode)
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, langCode)
    }
  }, [])

  // Translation function
  const t = useCallback(
    (key) => {
      const currentTranslations = translations[language] || translations.en
      return currentTranslations[key] || translations.en[key] || key
    },
    [language]
  )

  const value = {
    language,
    setLanguage,
    t,
    isRTL: false,
    availableLanguages: Object.keys(translations),
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageContext