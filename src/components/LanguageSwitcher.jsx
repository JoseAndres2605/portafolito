import { useLanguage } from "../i18n/LanguageContext";
import { FaGlobe } from "react-icons/fa";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-primary/10">
      <FaGlobe className="text-primary text-xs" />
      {["es", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`text-xs font-medium px-1.5 py-0.5 rounded uppercase transition-colors ${
            lang === l
              ? "bg-primary text-white"
              : "text-slate-600 dark:text-slate-400 hover:text-primary"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
