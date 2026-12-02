// fase16.cjs — Overhaul premium: toasts + admin dashboard + hero v3 + navbar v3 + index v2
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);
const warn = (m) => console.log(`\x1b[33m  ⚠ ${m}\x1b[0m`);
const files = {};

// ═══════════════════════════════════════════════════════
// 1. Toast system global
// ═══════════════════════════════════════════════════════
files["src/context/ToastContext.jsx"] = `import { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext();

const ICONS = {
  success: { Icon: FaCheckCircle, color: "text-green-400", bg: "from-green-500/20 to-emerald-500/20 border-green-500/30" },
  error: { Icon: FaExclamationCircle, color: "text-red-400", bg: "from-red-500/20 to-rose-500/20 border-red-500/30" },
  info: { Icon: FaInfoCircle, color: "text-blue-400", bg: "from-blue-500/20 to-cyan-500/20 border-blue-500/30" },
};

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback((message, type = "success", duration = 3000) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    if (duration > 0) setTimeout(() => remove(id), duration);
    return id;
  }, [remove]);

  return (
    <ToastContext.Provider value={{ toast, remove }}>
      {children}
      <div className="fixed top-20 right-4 z-[300] flex flex-col gap-2 pointer-events-none max-w-[90vw]">
        <AnimatePresence>
          {toasts.map((t) => {
            const { Icon, color, bg } = ICONS[t.type] || ICONS.info;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className={\`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r \${bg} bg-light-card/95 dark:bg-dark-card/95 backdrop-blur-xl border shadow-2xl\`}
              >
                <Icon className={\`\${color} text-lg shrink-0\`} />
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100 flex-1">
                  {t.message}
                </span>
                <button
                  onClick={() => remove(t.id)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors shrink-0"
                  aria-label="Cerrar"
                >
                  <FaTimes className="text-xs" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
`;

// ═══════════════════════════════════════════════════════
// 2. SkipToContent (a11y)
// ═══════════════════════════════════════════════════════
files["src/components/SkipToContent.jsx"] = `export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-medium focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
    >
      Saltar al contenido principal
    </a>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 3. AdminDashboard — vista de inicio del admin
// ═══════════════════════════════════════════════════════
files["src/components/Admin/AdminDashboard.jsx"] = `import { useContent } from "../../context/ContentContext";
import {
  FaUser, FaCode, FaProjectDiagram, FaBriefcase,
  FaQuoteRight, FaThLarge, FaGlobe, FaRocket,
} from "react-icons/fa";
import { motion } from "framer-motion";

const STAT_CARDS = [
  { key: "skills", label: "Skills", icon: FaCode, color: "from-blue-500 to-cyan-500", path: "skills" },
  { key: "projects", label: "Proyectos", icon: FaProjectDiagram, color: "from-purple-500 to-pink-500", path: "projects" },
  { key: "experience", label: "Experiencia", icon: FaBriefcase, color: "from-emerald-500 to-teal-500", path: "experience" },
  { key: "testimonials", label: "Testimonios", icon: FaQuoteRight, color: "from-amber-500 to-orange-500", path: "testimonials" },
];

export default function AdminDashboard({ onNavigate }) {
  const { content } = useContent();

  const totalWords = JSON.stringify(content).split(/\\s+/).length;
  const totalSections = Object.keys(content).length;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden border border-slate-700 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-transparent p-6 md:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Sistema en línea</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Hola, <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{content.perfil.nombre}</span> 👋
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl">
            Editá todo el contenido de tu portafolio desde acá. Los cambios se reflejan en vivo y podés exportarlos para producción.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {STAT_CARDS.map((card, i) => {
          const Icon = card.icon;
          const count = content[card.key]?.length || 0;
          return (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => onNavigate(card.path)}
              className="group relative p-4 md:p-5 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 text-left transition-all hover:-translate-y-1"
            >
              <div className={\`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br \${card.color} mb-3 shadow-lg\`}>
                <Icon className="text-white" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white mb-0.5">{count}</p>
              <p className="text-xs md:text-sm text-slate-400">{card.label}</p>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">
                →
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Quick actions + Info */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800"
        >
          <h3 className="font-bold text-sm text-slate-300 mb-3 flex items-center gap-2">
            <FaRocket className="text-indigo-400" /> Accesos rápidos
          </h3>
          <div className="space-y-2">
            <button onClick={() => onNavigate("perfil")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaUser className="text-indigo-400 text-xs" /> Editar perfil
            </button>
            <button onClick={() => onNavigate("hero")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaThLarge className="text-indigo-400 text-xs" /> Editar hero
            </button>
            <button onClick={() => onNavigate("seo")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaGlobe className="text-indigo-400 text-xs" /> Editar SEO
            </button>
            <a href="/" className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaRocket className="text-indigo-400 text-xs" /> Ver sitio en vivo
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800"
        >
          <h3 className="font-bold text-sm text-slate-300 mb-3 flex items-center gap-2">
            <FaGlobe className="text-purple-400" /> Estado del contenido
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Secciones</span>
              <span className="font-mono text-white">{totalSections}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Palabras totales</span>
              <span className="font-mono text-white">~{totalWords.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Guardado</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> localStorage
              </span>
            </div>
            <div className="pt-3 border-t border-slate-800">
              <p className="text-[11px] text-slate-500 leading-relaxed">
                💡 Tip: usá <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Ctrl+F</kbd> en el buscador del panel para encontrar cualquier campo.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 4. AdminSearch — búsqueda global en el contenido
// ═══════════════════════════════════════════════════════
files["src/components/Admin/AdminSearch.jsx"] = `import { useState, useMemo } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useContent } from "../../context/ContentContext";

function flatten(obj, prefix = "", results = []) {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? \`\${prefix}.\${k}\` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      flatten(v, path, results);
    } else if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (item && typeof item === "object") {
          flatten(item, \`\${path}[\${idx}]\`, results);
        } else if (typeof item === "string") {
          results.push({ path: \`\${path}[\${idx}]\`, value: item });
        }
      });
    } else if (typeof v === "string") {
      results.push({ path, value: v });
    }
  }
  return results;
}

export default function AdminSearch({ onNavigate, onClose }) {
  const { content } = useContent();
  const [query, setQuery] = useState("");

  const allItems = useMemo(() => flatten(content), [content]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return allItems
      .filter((item) => item.value.toLowerCase().includes(q) || item.path.toLowerCase().includes(q))
      .slice(0, 30);
  }, [query, allItems]);

  const navigateToPath = (path) => {
    // Extraer sección del path: "projects[0].title" → "projects"
    const section = path.split(/[.\\[]/)[0];
    onNavigate(section);
    onClose();
  };

  const highlight = (text) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(\`(\${query.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&')})\`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === query.toLowerCase()
        ? <mark key={i} className="bg-indigo-500/40 text-white rounded px-0.5">{p}</mark>
        : p
    );
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 focus-within:border-indigo-500 transition-colors">
        <FaSearch className="text-slate-400 text-sm" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar en todo el contenido..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500"
        />
        <button onClick={onClose} className="text-slate-400 hover:text-white p-1 min-w-[32px] min-h-[32px] flex items-center justify-center">
          <FaTimes className="text-xs" />
        </button>
      </div>

      {query && (
        <div className="absolute top-full mt-2 left-0 right-0 max-h-[60vh] overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-slate-500 text-center">Sin resultados para "{query}"</p>
          ) : (
            <div className="p-2">
              {results.map((r, i) => (
                <button
                  key={i}
                  onClick={() => navigateToPath(r.path)}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-[10px] font-mono text-indigo-400 mb-0.5 truncate">{r.path}</p>
                  <p className="text-sm text-slate-300 truncate">{highlight(r.value)}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 5. AdminPanel mejorado — dashboard + search + toasts
// ═══════════════════════════════════════════════════════
const adminPath = "src/components/Admin/AdminPanel.jsx";
let admin = fs.existsSync(adminPath) ? fs.readFileSync(adminPath, "utf8") : "";

if (admin) {
  // Imports
  admin = admin.replace(
    /import \{ FaSignOutAlt, FaBars, FaTimes, FaChevronDown \} from "react-icons\/fa";/,
    `import { FaSignOutAlt, FaBars, FaTimes, FaChevronDown, FaSearch, FaHome } from "react-icons/fa";
import AdminDashboard from "./AdminDashboard";
import AdminSearch from "./AdminSearch";
import { useToast } from "../../context/ToastContext";`
  );

  // Add "dashboard" as first section
  admin = admin.replace(
    /const SECTIONS = \[\n/,
    `const SECTIONS = [\n  { key: "_dashboard", label: "Dashboard", emoji: "🏠" },\n`
  );

  // Rename component default
  admin = admin.replace(
    /export default function AdminPanel\(\) \{\n  const \{ exportJSON, reset, importJSON \} = useContent\(\);/,
    `export default function AdminPanel() {
  const { exportJSON, reset, importJSON } = useContent();
  const { toast } = useToast();
  const [showSearch, setShowSearch] = useState(false);`
  );

  // Change default active to dashboard
  admin = admin.replace(
    /const \[active, setActive\] = useState\("perfil"\);/,
    `const [active, setActive] = useState("_dashboard");`
  );

  // Replace import handler to use toast
  admin = admin.replace(
    /setMsg\(success \? "✓ Importado" : "✗ JSON inválido"\);\n      setTimeout\(\(\) => setMsg\(""\), 2500\);/,
    `toast(success ? "Contenido importado" : "JSON inválido", success ? "success" : "error");`
  );

  // Add toasts for export & reset
  admin = admin.replace(
    /const handleImport = \(e\) => \{/,
    `const handleExport = () => {
    exportJSON();
    toast("Contenido exportado", "success");
  };

  const handleReset = () => {
    if (confirm("¿Resetear TODO?")) {
      reset();
      toast("Contenido reseteado", "info");
    }
  };

  const handleImport = (e) => {`
  );

  // Replace all exportJSON calls in JSX with handleExport
  admin = admin.replace(/onClick=\{exportJSON\}/g, "onClick={handleExport}");
  admin = admin.replace(
    /onClick=\{\(\) => \{ if \(confirm\("¿Resetear TODO\?"\)\) reset\(\); \}\}/g,
    "onClick={handleReset}"
  );

  // Insert AdminSearch toggle button in header, next to menu toggle
  admin = admin.replace(
    /<button onClick=\{\(\) => setMobileMenu\(!mobileMenu\)\} className="md:hidden p-2 rounded-lg bg-slate-800 min-w-\[44px\] min-h-\[44px\] flex items-center justify-center">/,
    `<button onClick={() => setShowSearch(true)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Buscar">
              <FaSearch className="text-sm" />
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 rounded-lg bg-slate-800 min-w-[44px] min-h-[44px] flex items-center justify-center">`
  );

  // Add search overlay + AdminDashboard rendering
  admin = admin.replace(
    /<div className="max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-6 grid md:grid-cols-4 gap-4 md:gap-6">/,
    `{showSearch && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={() => setShowSearch(false)}>
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <AdminSearch onNavigate={setActive} onClose={() => setShowSearch(false)} />
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-6 grid md:grid-cols-4 gap-4 md:gap-6">`
  );

  // Insert AdminDashboard when active === "_dashboard"
  admin = admin.replace(
    /<div className="flex items-center gap-2 mb-4">\s*<span className="text-xl md:text-2xl">\{currentSection\?\.emoji\}<\/span>\s*<h2 className="text-lg md:text-xl font-bold text-indigo-400">\{currentSection\?\.label\}<\/h2>\s*<\/div>\s*<SectionBody section=\{active\} \/>/s,
    `{active === "_dashboard" ? (
            <AdminDashboard onNavigate={setActive} />
          ) : (
            <>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl md:text-2xl">{currentSection?.emoji}</span>
                <h2 className="text-lg md:text-xl font-bold text-indigo-400">{currentSection?.label}</h2>
              </div>
              <SectionBody section={active} />
            </>
          )}`
  );

  // In sidebar, treat _dashboard specially - already handled since it's in SECTIONS
  // Also hide "Título de sección" in _dashboard context - handled above

  files[adminPath] = admin;
  ok("AdminPanel actualizado (dashboard + search + toasts)");
}

// ═══════════════════════════════════════════════════════
// 6. Hero v3 — gradiente animado + glow mejorado
// ═══════════════════════════════════════════════════════
const heroPath = "src/components/Hero.jsx";
if (fs.existsSync(heroPath)) {
  let c = fs.readFileSync(heroPath, "utf8");

  // Add animated gradient on the name
  c = c.replace(
    /bg-\[length:200%_auto\]/,
    "bg-[length:200%_auto] animate-gradient-shift"
  );

  files[heroPath] = c;
  ok("Hero actualizado (gradiente animado)");
}

// ═══════════════════════════════════════════════════════
// 7. Navbar v3 — indicador activo mejorado + bg al scrollear
// ═══════════════════════════════════════════════════════
const navPath = "src/components/Navbar.jsx";
if (fs.existsSync(navPath)) {
  let c = fs.readFileSync(navPath, "utf8");

  // Improve active indicator with dot
  c = c.replace(
    /<motion\.span\s+layoutId="active-indicator"\s+className="absolute -bottom-1 left-0 right-0 h-0\.5 bg-gradient-to-r from-primary to-accent rounded-full"\s+\/>/,
    `<>
                <motion.span
                  layoutId="active-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                />
                <motion.span
                  layoutId="active-dot"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              </>`
  );

  // Add gradient border bottom when scrolled
  c = c.replace(
    /: "bg-transparent"\)\}/,
    `: "bg-transparent") + (scrolled ? " border-b border-light-border/50 dark:border-dark-border/50" : "")}`
  );

  files[navPath] = c;
  ok("Navbar actualizada (indicador + border)");
}

// ═══════════════════════════════════════════════════════
// 8. index.html v2 — performance y meta
// ═══════════════════════════════════════════════════════
const htmlPath = "index.html";
if (fs.existsSync(htmlPath)) {
  let c = fs.readFileSync(htmlPath, "utf8");

  if (!c.includes("dns-prefetch")) {
    // Add dns-prefetch and preconnect for external resources
    c = c.replace(
      /<link rel="preconnect" href="https:\/\/fonts.gstatic.com" crossorigin \/>/,
      `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="dns-prefetch" href="https://images.unsplash.com" />
    <link rel="dns-prefetch" href="https://api.github.com" />
    <link rel="preconnect" href="https://api.github.com" />`
    );

    // Add better meta
    c = c.replace(
      /<meta name="format-detection" content="telephone=no" \/>/,
      `<meta name="format-detection" content="telephone=no" />
    <meta name="color-scheme" content="dark light" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />`
    );

    // Add loading hint
    c = c.replace(
      /<body class="/,
      `<!-- Hint: mejor performance con preload del font principal -->
    
  <body class="`
    );

    files[htmlPath] = c;
    ok("index.html actualizado (perf + meta)");
  }
}

// ═══════════════════════════════════════════════════════
// 9. index.css — gradient shift animation + mejoras
// ═══════════════════════════════════════════════════════
const cssPath = "src/index.css";
let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

if (!css.includes("/* fase16 */")) {
  css += `

/* fase16 — premium polish */
@layer utilities {
  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  .animate-gradient-shift {
    animation: gradientShift 6s ease infinite;
  }
  
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }
  .shimmer {
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.08),
      transparent
    );
    background-size: 1000px 100%;
    animation: shimmer 2s infinite linear;
  }
}

/* Card premium hover con gradient border */
.card-premium {
  position: relative;
  isolation: isolate;
}
.card-premium::before {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(135deg, rgb(var(--primary-rgb) / 0.5), rgb(var(--accent-rgb) / 0.5));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
.card-premium:hover::before {
  opacity: 1;
}

/* Better focus for accessibility */
*:focus-visible {
  outline: 2px solid rgb(var(--primary-rgb));
  outline-offset: 3px;
  border-radius: 6px;
}

/* Smooth section transitions */
main > section {
  content-visibility: auto;
  contain-intrinsic-size: 0 800px;
}
`;
}
files[cssPath] = css;
ok("index.css actualizado (premium polish)");

// ═══════════════════════════════════════════════════════
// 10. main.jsx — add ToastProvider
// ═══════════════════════════════════════════════════════
const mainPath = "src/main.jsx";
if (fs.existsSync(mainPath)) {
  let c = fs.readFileSync(mainPath, "utf8");
  if (!c.includes("ToastProvider")) {
    c = c.replace(
      /import \{ LanguageProvider \} from "\.\/i18n\/LanguageContext";/,
      `import { LanguageProvider } from "./i18n/LanguageContext";
import { ToastProvider } from "./context/ToastContext";`
    );
    c = c.replace(
      /<LanguageProvider>/,
      `<ToastProvider>
            <LanguageProvider>`
    );
    c = c.replace(
      /<\/LanguageProvider>/,
      `</LanguageProvider>
          </ToastProvider>`
    );
    files[mainPath] = c;
    ok("main.jsx actualizado (ToastProvider)");
  }
}

// ═══════════════════════════════════════════════════════
// 11. App.jsx — add SkipToContent + main-content id
// ═══════════════════════════════════════════════════════
const appPath = "src/App.jsx";
if (fs.existsSync(appPath)) {
  let c = fs.readFileSync(appPath, "utf8");
  if (!c.includes("SkipToContent")) {
    c = c.replace(
      /import BottomNav from "\.\/components\/BottomNav";/,
      `import BottomNav from "./components/BottomNav";
import SkipToContent from "./components/SkipToContent";`
    );
    c = c.replace(
      /<div className="min-h-screen">/,
      `<div className="min-h-screen">
      <SkipToContent />`
    );
    c = c.replace(
      /<main className="relative z-10">/,
      `<main id="main-content" className="relative z-10">`
    );
    files[appPath] = c;
    ok("App.jsx actualizado (SkipToContent + main id)");
  }
}

// ═══════════════════════════════════════════════════════
// 12. Skeleton loader para GitHubProjects
// ═══════════════════════════════════════════════════════
const ghPath = "src/components/GitHubProjects.jsx";
if (fs.existsSync(ghPath)) {
  let c = fs.readFileSync(ghPath, "utf8");
  if (c.includes("animate-pulse") && !c.includes("shimmer")) {
    c = c.replace(
      /animate-pulse/g,
      "animate-pulse shimmer"
    );
    files[ghPath] = c;
    ok("GitHubProjects actualizado (shimmer loader)");
  }
}

// ═══════════════════════════════════════════════════════
// WRITE LOOP
// ═══════════════════════════════════════════════════════
for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 16 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("Probá:");
console.log("  🏠 Admin → /admin → Dashboard con stats");
console.log("  🔍 Admin → botón lupa → buscar cualquier campo");
console.log("  🎨 Toasts al importar/exportar/resetear");
console.log("  ⌨️  Tab al inicio de la página → Skip to content");
console.log("  ✨ Hero con gradiente animado");
console.log("  🌈 Navbar con dot indicador activo");