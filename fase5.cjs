// fase5.cjs — i18n ES/EN con switcher (sin dependencias externas)
const fs = require("fs");
const path = require("path");

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {
  "src/i18n/translations.js": `export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Skills",
      projects: "Proyectos",
      github: "GitHub",
      experience: "Experiencia",
      contact: "Contacto",
    },
    hero: {
      greeting: "¡Hola! Soy",
      roles: [
        "Desarrollador Full Stack",
        "Frontend Engineer",
        "Backend Developer",
        "Problem Solver",
      ],
      bio: "Construyo aplicaciones web modernas, rápidas y con buena UX. Apasionado por React, Node.js y el diseño limpio.",
      projectsBtn: "Ver proyectos",
      contactBtn: "Contactame",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      github: "GitHub",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi! I'm",
      roles: [
        "Full Stack Developer",
        "Frontend Engineer",
        "Backend Developer",
        "Problem Solver",
      ],
      bio: "I build modern, fast web apps with great UX. Passionate about React, Node.js and clean design.",
      projectsBtn: "See projects",
      contactBtn: "Contact me",
    },
  },
};
`,

  "src/i18n/LanguageContext.jsx": `import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "./translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem("lang") || "es"
  );

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => {
    const parts = key.split(".");
    let value = translations[lang];
    for (const p of parts) {
      if (value == null) return key;
      value = value[p];
    }
    return value ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
`,

  "src/components/LanguageSwitcher.jsx": `import { useLanguage } from "../i18n/LanguageContext";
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
          className={\`text-xs font-medium px-1.5 py-0.5 rounded uppercase transition-colors \${
            lang === l
              ? "bg-primary text-white"
              : "text-slate-600 dark:text-slate-400 hover:text-primary"
          }\`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
`,

  "src/components/Navbar.jsx": `import { useState, useEffect } from "react";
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
          : "bg-transparent")}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          TuNombre.
        </a>

        <div className="hidden md:flex items-center gap-5">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.key}
                href={\`#\${l.href}\`}
                className={\`text-sm font-medium transition-colors relative py-1 \${
                  isActive ? "text-primary" : "hover:text-primary"
                }\`}
              >
                {t(\`nav.\${l.key}\`)}
                {isActive && (
                  <motion.span
                    layoutId="active-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                )}
              </a>
            );
          })}
          <LanguageSwitcher />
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
              href={\`#\${l.href}\`}
              onClick={() => setOpen(false)}
              className={\`transition-colors \${
                active === l.href ? "text-primary font-semibold" : "hover:text-primary"
              }\`}
            >
              {t(\`nav.\${l.key}\`)}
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
`,

  "src/components/Hero.jsx": `import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Typed from "react-typed";
import { useLanguage } from "../i18n/LanguageContext";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ ACÁ TUS DATOS PERSONALES
// ═══════════════════════════════════════════════════════
const HERO = {
  name: "Tu Nombre",
  github: "https://github.com/tuuser",
  linkedin: "https://linkedin.com/in/tuuser",
  email: "tu@email.com",
};
// ═══════════════════════════════════════════════════════

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden"
    >
      <div className="max-w-4xl text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary font-medium mb-3"
        >
          {t("hero.greeting")}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold mb-4"
        >
          {HERO.name}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-semibold mb-6 text-primary"
        >
          <Typed
            strings={t("hero.roles")}
            typeSpeed={60}
            backSpeed={30}
            backDelay={1500}
            loop
          />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
        >
          {t("hero.bio")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <a href="#projects" className="btn-primary">
            {t("hero.projectsBtn")}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all"
          >
            {t("hero.contactBtn")}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-6 justify-center text-2xl text-slate-600 dark:text-slate-400"
        >
          <a href={HERO.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
            <FaGithub />
          </a>
          <a href={HERO.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
            <FaLinkedin />
          </a>
          <a href={\`mailto:\${HERO.email}\`} className="hover:text-primary transition-colors">
            <FaEnvelope />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-2xl text-primary"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
`,

  "src/main.jsx": `import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
`,
};

for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 5 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");