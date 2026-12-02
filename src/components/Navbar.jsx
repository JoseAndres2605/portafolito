import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../i18n/LanguageContext";
import { useActiveSection } from "../hooks/useActiveSection";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
  { key: "home", href: "home" },
  { key: "about", href: "about" },
  { key: "skills", href: "skills" },
  { key: "projects", href: "projects" },
  { key: "github", href: "github" },
  { key: "experience", href: "experience" },
  { key: "contact", href: "contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={"fixed top-0 w-full z-50 transition-all duration-300 " +
        (scrolled
          ? "bg-light-card/80 dark:bg-dark-card/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent") + (scrolled ? " border-b border-light-border/50 dark:border-dark-border/50" : "")}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          José Andrés.
        </a>

        <div className="hidden md:flex items-center gap-5">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.key}
                href={`#${l.href}`}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive ? "text-primary" : "hover:text-primary"
                }`}
              >
                {t(`nav.${l.key}`)}
                {isActive && (
                  <>
                <>
                <motion.span
                  layoutId="active-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                />
                <motion.span
                  layoutId="active-dot"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              </>
                <motion.span
                  layoutId="active-dot"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              </>
                )}
              </a>
            );
          })}
          <LanguageSwitcher />
          <kbd className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-md bg-light-border dark:bg-dark-border text-[10px] font-mono text-slate-500">
            ⌘K
          </kbd>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
            aria-label="Cambiar tema"
          >
            {theme === "dark" ? <FaSun className="text-primary" /> : <FaMoon className="text-primary" />}
          </button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-light-card dark:bg-dark-card px-6 py-4 flex flex-col gap-4"
        >
          {LINKS.map((l) => (
            <a
              key={l.key}
              href={`#${l.href}`}
              onClick={() => setOpen(false)}
              className={`transition-colors ${
                active === l.href ? "text-primary font-semibold" : "hover:text-primary"
              }`}
            >
              {t(`nav.${l.key}`)}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-light-border dark:border-dark-border">
            <LanguageSwitcher />
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 text-sm"
            >
              {theme === "dark" ? <><FaSun /> Modo claro</> : <><FaMoon /> Modo oscuro</>}
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
