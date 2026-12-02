// fase13.cjs — Command Palette + 404 + Section Indicator + ScrollToTop circular
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {};

// ═══════════════════════════════════════════════════════
// 1. CommandPalette
// ═══════════════════════════════════════════════════════
files["src/components/CommandPalette.jsx"] = `import { useState, useEffect, useRef } from "react";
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
            className="fixed top-[15vh] left-1/2 -translate-x-1/2 w-[90vw] max-w-lg z-[201]"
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
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-light-border dark:bg-dark-border text-slate-500 font-mono">
                  ESC
                </kbd>
              </div>

              <div ref={listRef} className="max-h-[60vh] overflow-y-auto py-2">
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
                          className={\`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors text-left \${
                            isSelected
                              ? "bg-primary/10 text-primary"
                              : "text-slate-700 dark:text-slate-300 hover:bg-light-border/40 dark:hover:bg-dark-border/40"
                          }\`}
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
`;

// ═══════════════════════════════════════════════════════
// 2. NotFound 404
// ═══════════════════════════════════════════════════════
files["src/components/NotFound.jsx"] = `import { motion } from "framer-motion";
import { FaHome, FaArrowLeft } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function NotFound() {
  const { content } = useContent();
  const p = content.perfil;

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-light-bg dark:bg-dark-bg relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/20 blur-[100px]" />

      <div className="max-w-2xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="text-[120px] md:text-[180px] font-black leading-none bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent select-none"
        >
          404
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold mb-3 mt-4"
        >
          Página no encontrada
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto"
        >
          La URL que buscás no existe (o fue movida). Pero hey, ya que estás acá, volvé al inicio y mirá mis proyectos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a href="/" className="btn-primary flex items-center gap-2">
            <FaHome /> Volver al inicio
          </a>
          <a
            href="/#projects"
            className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all flex items-center gap-2"
          >
            <FaArrowLeft /> Ver proyectos
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs text-slate-500 mt-12"
        >
          © {new Date().getFullYear()} {p?.nombreCompleto || "Portfolio"}
        </motion.p>
      </div>
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 3. Section Indicator
// ═══════════════════════════════════════════════════════
files["src/components/SectionIndicator.jsx"] = `import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection";

const SECTIONS = [
  { id: "home", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Proyectos" },
  { id: "github", label: "GitHub" },
  { id: "experience", label: "Experiencia" },
  { id: "testimonials", label: "Testimonios" },
  { id: "contact", label: "Contacto" },
];

export default function SectionIndicator() {
  const active = useActiveSection(SECTIONS.map((s) => s.id));
  const [hovered, setHovered] = useState(null);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        const isHovered = hovered === s.id;
        return (
          <a
            key={s.id}
            href={\`#\${s.id}\`}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            className="relative flex items-center justify-end group"
            aria-label={s.label}
          >
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-6 px-2.5 py-1 rounded-md bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-[10px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap shadow-lg"
                >
                  {s.label}
                </motion.span>
              )}
            </AnimatePresence>
            <motion.div
              animate={{
                width: isActive ? 20 : 8,
                height: 8,
              }}
              transition={{ duration: 0.3 }}
              className={\`rounded-full transition-colors \${
                isActive
                  ? "bg-gradient-to-r from-primary to-accent"
                  : "bg-slate-400 dark:bg-slate-600 group-hover:bg-primary"
              }\`}
            />
          </a>
        );
      })}
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 4. ScrollToTop mejorado con ring
// ═══════════════════════════════════════════════════════
files["src/components/ScrollToTop.jsx"] = `import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 flex items-center justify-center group"
          aria-label="Volver arriba"
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 48 48"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="text-light-border dark:text-dark-border"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{ pathLength: progress }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/40 group-hover:scale-110 transition-transform">
            <FaArrowUp className="text-sm" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 5. App.jsx con Routes
// ═══════════════════════════════════════════════════════
files["src/App.jsx"] = `import { Routes, Route } from "react-router-dom";
import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import GitHubProjects from "./components/GitHubProjects";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SectionIndicator from "./components/SectionIndicator";
import CommandPalette from "./components/CommandPalette";
import AdminPanel from "./components/Admin/AdminPanel";
import NotFound from "./components/NotFound";

function MainSite() {
  return (
    <div className="min-h-screen">
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <BackgroundBlobs />
      <Navbar />
      <SectionIndicator />
      <CommandPalette />
      <main className="relative z-10">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <Marquee />
        <Projects />
        <GitHubProjects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 6. CommandPalette hint en el Navbar
// ═══════════════════════════════════════════════════════
const navPath = "src/components/Navbar.jsx";
if (fs.existsSync(navPath)) {
  let c = fs.readFileSync(navPath, "utf8");
  if (!c.includes("Ctrl+K") && !c.includes("Ctrl + K")) {
    // Insert hint between LanguageSwitcher and theme toggle
    c = c.replace(
      /<LanguageSwitcher \/>/,
      `<LanguageSwitcher />
          <kbd className="hidden xl:flex items-center gap-1 px-2 py-1 rounded-md bg-light-border dark:bg-dark-border text-[10px] font-mono text-slate-500">
            ⌘K
          </kbd>`
    );
    files[navPath] = c;
  }
}

// ═══════════════════════════════════════════════════════
// WRITE LOOP
// ═══════════════════════════════════════════════════════
for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 13 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Cambios importantes:");
console.log("  • Admin ahora es /admin (no #admin)");
console.log("  • Ctrl+K abre la Command Palette");
console.log("  • URLs inexistentes → 404 custom");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");