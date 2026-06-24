import { useLanguage } from "../context/LanguageContext";
import { translations } from "../translations";

export function useTranslation() {
  const { language, toggleLanguage, setLang } = useLanguage();
  const t = translations[language];

  return { t, language, toggleLanguage, setLang };
}
