import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Persist user preference in localStorage
    return localStorage.getItem("udaya-lang") || "hi";
  });

  useEffect(() => {
    localStorage.setItem("udaya-lang", language);
    
    // Update html lang attribute for accessibility + SEO
    document.documentElement.lang = language;
    
    // Update font class on body for correct rendering
    if (language === "hi") {
      document.body.classList.add("font-hindi");
      document.body.classList.remove("font-english");
    } else {
      document.body.classList.add("font-english");
      document.body.classList.remove("font-hindi");
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "hi" ? "en" : "hi"));
  };

  const setLang = (lang) => {
    if (lang === "hi" || lang === "en") setLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
