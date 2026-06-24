import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";

export default function LanguageToggle({ variant = "navbar" }) {
  const { language, setLang } = useTranslation();
  
  const isNavbar = variant === "navbar";
  
  return (
    <div
      className={`
        inline-flex items-center rounded-full p-1 gap-1 cursor-pointer
        ${isNavbar 
          ? "border border-black/10 bg-black/5" 
          : "border border-gray-200 bg-gray-50"}
      `}
      role="group"
      aria-label="Language selector"
    >
      {["hi", "en"].map((lang) => (
        <button
          key={lang}
          onClick={() => setLang(lang)}
          className="relative rounded-full px-3 py-1.5 text-sm font-semibold
                     transition-colors duration-200 focus:outline-none
                     focus-visible:ring-2 focus-visible:ring-[#2D7A3A]"
          aria-pressed={language === lang}
          aria-label={lang === "hi" ? "Switch to Hindi" : "Switch to English"}
        >
          {language === lang && (
            <motion.span
              layoutId={`lang-active-${variant}`}
              className="absolute inset-0 bg-[#2D7A3A] rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span
            className={`relative z-10 flex items-center gap-1.5
              ${language === lang 
                ? "text-white" 
                : isNavbar ? "text-[#181d18]" : "text-gray-400"}`}
          >
            <span>{lang === "hi" ? "🇮🇳" : "🇬🇧"}</span>
            <span>{lang === "hi" ? "हिं" : "En"}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
