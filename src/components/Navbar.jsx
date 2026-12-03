import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../i18n/LanguageContext";
import { useActiveSection } from "../hooks/useActiveSection";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
  { key: "inicio", href: "home", labelEs: "Inicio", labelEn: "Home" },
  { key: "sobreMi", href: "about", labelEs: "Sobre mí", labelEn: "About" },
  { key: "lunify", href: "lunify", labelEs: "Lunify", labelEn: "Lunify" },
  { key: "proyectos", href: "projects", labelEs: "Proyectos", labelEn: "Projects" },
  { key: "tecnologia", href: "tecnologia", labelEs: "Tecnología", labelEn: "Tech" },
  { key: "diario", href: "diario", labelEs: "Diario", labelEn: "Journal" },
  { key: "ahora", href: "currently", labelEs: "Ahora", labelEn: "Now" },
  { key: "contacto", href: "contact", labelEs: "Contacto", labelEn: "Contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={
          "fixed top-0 w-full z-50 transition-all duration-300 " +
          (scrolled
            ? "bg-paper/85 dark:bg-dark-bg/85 backdrop-blur-lg border-b border-light-border dark:border-dark-border"
            : "bg-transparent border-b border-transparent")
        }
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="font-serif text-2xl font-medium tracking-tight text-ink dark:text-slate-100"
          >
            José Andrés<span className="text-primary">.</span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => {
              const isActive = active === l.href;
              return (
                <a
                  key={l.key}
                  href={`#${l.href}`}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? "text-primary"
                      : "text-stone-600 dark:text-stone-400 hover:text-primary"
                  }`}
                >
                  {lang === "en" ? l.labelEn : l.labelEs}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
            <div className="flex items-center gap-3 pl-4 border-l border-light-border dark:border-dark-border">
              <LanguageSwitcher />
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-stone-600 dark:text-stone-400 hover:text-primary hover:bg-light-border dark:hover:bg-dark-border transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center"
                aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              >
                {theme === "dark" ? <FaSun /> : <FaMoon />}
              </button>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-stone-600 dark:text-stone-400 hover:text-primary transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Cambiar tema"
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>
            <button
              className="p-2 text-ink dark:text-slate-100 min-w-[40px] min-h-[40px] flex items-center justify-center"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
            >
              {open ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-paper dark:bg-dark-bg pt-20 px-6"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.key}
                  href={`#${l.href}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className={`py-4 text-2xl font-serif border-b border-light-border dark:border-dark-border transition-colors ${
                    active === l.href
                      ? "text-primary"
                      : "text-ink dark:text-slate-100 hover:text-primary"
                  }`}
                >
                  {lang === "en" ? l.labelEn : l.labelEs}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
