import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const LanguageContext = createContext(undefined);

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("en");

  const handleLanguageChange = useCallback(() => {
    setLanguage(language === "en" ? "ka" : "en");
  }, [language]);

  const value = useMemo(() => {
    return {
      language,
      handleLanguageChange,
    };
  }, [language, handleLanguageChange]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");

  return context;
};

export { LanguageProvider, useLanguage };
