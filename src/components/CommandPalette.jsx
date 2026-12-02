import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome, FaUser, FaCode, FaProjectDiagram, FaGithub,
  FaBriefcase, FaQuoteRight, FaEnvelope, FaSun, FaMoon,
  FaGlobe, FaSearch, FaArrowRight, FaCog,
} from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../i18n/LanguageContext";

const SECTIONS = [
  { id: "home", label: "Inicio", icon: FaHome },
  { id: "about", label: "Sobre mí", icon: FaUser },
  { id: "skills", label: "Skills", icon: FaCode },
  { id: "projects", label: "Proyectos", icon: FaProjectDiagram },
  { id: "github", label: "GitHub", icon: FaGithub },
  { id: "experience", label: "Experiencia", icon: FaBriefcase },
  { id: "testimonials", label: "Testimonios", icon: FaQuoteRight },
  { id: "contact", label: "Contacto", icon: FaEnvelope },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const commands = [
    ...SECTIONS.map((s) => ({
      id: s.id,
      label: "Ir a " + s.label,
      icon: s.icon,
      group: "Navegar",
      action: () => {
        const el = document.getElementById(s.id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    })),
    {
      id: "theme",
      label: theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
      icon: theme === "dark" ? FaSun : FaMoon,
      group: "Acciones",
      action: toggleTheme,
    },
    {
      id: "lang",
      label: lang === "es" ? "Switch to English" : "Cambiar a Español",
      icon: FaGlobe,
      group: "Acciones",
      action: () => setLang(lang === "es" ? "en" : "es"),
    },
    {
      id: "admin",
      label: "Ir al panel admin",
      icon: FaCog,
      group: "Acciones",
      action: () => (window.location.href = "/admin"),
    },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const groups = filtered.reduce((acc, c) => {
    if (!acc[c.group]) acc[c.group] = [];
    acc[c.group].push(c);
    return acc;
  }, {});

  const flatFiltered = Object.values(groups).flat();

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, flatFiltered.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === "Enter" && flatFiltered[selected]) {
      flatFiltered[selected].action();
      setOpen(false);
    }
  };

  useEffect(() => {
    if (listRef.current) {
      const el = listRef.current.querySelector("[data-selected='true']");
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [selected]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed top-4 md:top-[15vh] left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] md:w-[90vw] max-w-lg z-[201]"
          >
            <div className="bg-light-card dark:bg-dark-card rounded-2xl shadow-2xl border border-light-border dark:border-dark-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-light-border dark:border-dark-border">
                <FaSearch className="text-slate-400 text-sm" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                  onKeyDown={onKeyDown}
                  placeholder="Buscar sección o acción..."
                  className="flex-1 bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400"
                />
                <kbd className="hidden md:block text-[10px] px-1.5 py-0.5 rounded bg-light-border dark:bg-dark-border text-slate-500 font-mono">ESC</kbd>
              </div>

              <div ref={listRef} className="max-h-[50vh] md:max-h-[60vh] overflow-y-auto py-2">
                {flatFiltered.length === 0 && (
                  <p className="text-center text-sm text-slate-500 py-6">Sin resultados</p>
                )}
                {Object.entries(groups).map(([group, items]) => (
                  <div key={group} className="mb-2">
                    <p className="px-4 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {group}
                    </p>
                    {items.map((cmd) => {
                      const Icon = cmd.icon;
                      const idx = flatFiltered.indexOf(cmd);
                      const isSelected = idx === selected;
                      return (
                        <button
                          key={cmd.id}
                          data-selected={isSelected}
                          onClick={() => { cmd.action(); setOpen(false); }}
                          onMouseEnter={() => setSelected(idx)}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors text-left ${
                            isSelected
                              ? "bg-primary/10 text-primary"
                              : "text-slate-700 dark:text-slate-300 hover:bg-light-border/40 dark:hover:bg-dark-border/40"
                          }`}
                        >
                          <Icon className="text-sm" />
                          <span className="flex-1">{cmd.label}</span>
                          {isSelected && <FaArrowRight className="text-xs" />}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 px-4 py-2 border-t border-light-border dark:border-dark-border text-[10px] text-slate-500">
                <span><kbd className="px-1 rounded bg-light-border dark:bg-dark-border">↑↓</kbd> navegar</span>
                <span><kbd className="px-1 rounded bg-light-border dark:bg-dark-border">↵</kbd> ejecutar</span>
                <span><kbd className="px-1 rounded bg-light-border dark:bg-dark-border">ESC</kbd> cerrar</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
