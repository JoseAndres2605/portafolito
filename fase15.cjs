// fase15.cjs — Accent Color Picker + Currently section + Testimonials carousel
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);
const warn = (m) => console.log(`\x1b[33m  ⚠ ${m}\x1b[0m`);
const files = {};

// ═══════════════════════════════════════════════════════
// 1. tailwind.config.js — colors como CSS vars
// ═══════════════════════════════════════════════════════
const twPath = "tailwind.config.js";
if (fs.existsSync(twPath)) {
  let c = fs.readFileSync(twPath, "utf8");
  c = c.replace(
    /primary:\s*"#[0-9a-fA-F]+"/,
    'primary: "rgb(var(--primary-rgb) / <alpha-value>)"'
  );
  c = c.replace(
    /accent:\s*"#[0-9a-fA-F]+"/,
    'accent: "rgb(var(--accent-rgb) / <alpha-value>)"'
  );
  files[twPath] = c;
  warn("Tailwind ahora usa CSS vars → recargá para ver cambios de color");
}

// ═══════════════════════════════════════════════════════
// 2. index.css — CSS vars root + estilos picker
// ═══════════════════════════════════════════════════════
const cssPath = "src/index.css";
let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

if (!css.includes("--primary-rgb")) {
  css = css.replace(
    /@tailwind utilities;/,
    `@tailwind utilities;

@layer base {
  :root {
    --primary-rgb: 99 102 241;
    --accent-rgb: 139 92 246;
  }
}`
  );
}

if (!css.includes("/* fase15 */")) {
  css += `

/* fase15 — accent picker + carousel */
@layer utilities {
  .carousel-snap {
    scroll-snap-type: x mandatory;
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .carousel-snap::-webkit-scrollbar { display: none; }
  .carousel-snap > * {
    scroll-snap-align: center;
  }
}
`;
}
files[cssPath] = css;

// ═══════════════════════════════════════════════════════
// 3. AccentColorPicker
// ═══════════════════════════════════════════════════════
files["src/components/AccentColorPicker.jsx"] = `import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPalette, FaCheck, FaUndo } from "react-icons/fa";

const THEMES = [
  { id: "indigo",  name: "Indigo",  primary: "99 102 241", accent: "139 92 246", swatch: "#6366f1" },
  { id: "blue",    name: "Blue",    primary: "59 130 246", accent: "6 182 212",  swatch: "#3b82f6" },
  { id: "emerald", name: "Emerald", primary: "16 185 129", accent: "20 184 166", swatch: "#10b981" },
  { id: "rose",    name: "Rose",    primary: "244 63 94",  accent: "236 72 153", swatch: "#f43f5e" },
  { id: "amber",   name: "Amber",   primary: "245 158 11", accent: "249 115 22", swatch: "#f59e0b" },
  { id: "violet",  name: "Violet",  primary: "139 92 246", accent: "217 70 239", swatch: "#8b5cf6" },
  { id: "red",     name: "Red",     primary: "239 68 68",  accent: "236 72 153", swatch: "#ef4444" },
  { id: "slate",   name: "Slate",   primary: "100 116 139", accent: "148 163 184", swatch: "#64748b" },
];

const STORAGE_KEY = "accent_theme";

function applyTheme(theme) {
  document.documentElement.style.setProperty("--primary-rgb", theme.primary);
  document.documentElement.style.setProperty("--accent-rgb", theme.accent);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.swatch);
  localStorage.setItem(STORAGE_KEY, theme.id);
}

export default function AccentColorPicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("indigo");
  const ref = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) || "indigo";
    const theme = THEMES.find(t => t.id === saved) || THEMES[0];
    applyTheme(theme);
    setCurrent(theme.id);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const select = (theme) => {
    applyTheme(theme);
    setCurrent(theme.id);
  };

  const reset = () => {
    applyTheme(THEMES[0]);
    setCurrent("indigo");
  };

  return (
    <div ref={ref} className="fixed bottom-24 left-4 lg:bottom-6 lg:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-16 left-0 mb-2 p-3 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border shadow-2xl min-w-[240px]"
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Color de acento
              </p>
              <button
                onClick={reset}
                className="text-xs text-slate-500 hover:text-primary flex items-center gap-1 transition-colors"
                aria-label="Reset"
              >
                <FaUndo className="text-[10px]" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => select(theme)}
                  className="relative group aspect-square rounded-xl transition-transform hover:scale-110 flex items-center justify-center"
                  style={{
                    background: \`linear-gradient(135deg, \${theme.swatch}, \${theme.swatch}dd)\`,
                  }}
                  aria-label={theme.name}
                  title={theme.name}
                >
                  {current === theme.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <FaCheck className="text-white text-sm drop-shadow-lg" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-3">
              Se guarda en tu navegador
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/40 flex items-center justify-center"
        aria-label="Cambiar color de tema"
      >
        <FaPalette className="text-lg" />
      </motion.button>
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 4. Currently
// ═══════════════════════════════════════════════════════
files["src/components/Currently.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

const COLORS = [
  "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  "from-purple-500/20 to-pink-500/20 border-purple-500/30",
  "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  "from-amber-500/20 to-orange-500/20 border-amber-500/30",
];

export default function Currently() {
  const { content } = useContent();
  const data = content.currently;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!data?.items?.length) return null;

  return (
    <section id="currently" ref={ref} className="section-container">
      <SectionHeading
        number="05.5"
        title={data.title || "Ahora"}
        subtitle={data.subtitle || "En qué ando metido estos días"}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto">
        {data.items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className={\`relative p-5 rounded-2xl bg-gradient-to-br \${COLORS[i % COLORS.length]} backdrop-blur-sm border hover:-translate-y-1 transition-all duration-300 group\`}
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl shrink-0 group-hover:scale-110 transition-transform">
                {item.emoji || "✨"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 5. Testimonials con carousel mobile
// ═══════════════════════════════════════════════════════
files["src/components/Testimonials.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  if (!content.testimonials?.length) return null;

  return (
    <section id="testimonials" ref={ref} className="section-container">
      <SectionHeading
        number="07"
        title="Testimonios"
        subtitle="Lo que dicen quienes trabajaron conmigo"
      />

      {/* Mobile: carousel with snap */}
      <div className="md:hidden -mx-6 px-6 overflow-x-auto carousel-snap">
        <div className="flex gap-4 pb-4">
          {content.testimonials.map((tm, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="min-w-[85%] snap-center"
            >
              <div className="relative h-full p-5 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
                <FaQuoteLeft className="text-primary/30 text-2xl mb-3" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {tm.text}
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: tm.rating }).map((_, k) => (
                    <FaStar key={k} className="text-yellow-400 text-xs" />
                  ))}
                </div>
                <div className="pt-3 border-t border-light-border dark:border-dark-border">
                  <p className="font-semibold text-sm">{tm.name}</p>
                  <p className="text-xs text-slate-500">{tm.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500 pb-4">
          ← Deslizá para ver más →
        </p>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {content.testimonials.map((tm, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="relative p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <FaQuoteLeft className="text-primary/30 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {tm.text}
            </p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: tm.rating }).map((_, k) => (
                <FaStar key={k} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border">
              <p className="font-semibold text-sm">{tm.name}</p>
              <p className="text-xs text-slate-500">{tm.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 6. content.json — agregar "currently"
// ═══════════════════════════════════════════════════════
const contentPath = "src/data/content.json";
if (fs.existsSync(contentPath)) {
  try {
    const c = JSON.parse(fs.readFileSync(contentPath, "utf8"));
    if (!c.currently) {
      c.currently = {
        title: "Ahora",
        subtitle: "En qué ando metido estos días",
        items: [
          { label: "Construyendo", value: "Mi portafolio con React y Tailwind", emoji: "🚀" },
          { label: "Aprendiendo", value: "TypeScript avanzado y AWS", emoji: "📚" },
          { label: "Leyendo", value: "Clean Code de Robert C. Martin", emoji: "📖" },
          { label: "Escuchando", value: "Lo-fi para concentrarme", emoji: "🎧" },
        ],
      };
      fs.writeFileSync(contentPath, JSON.stringify(c, null, 2));
      ok("content.json + sección 'currently'");
    } else {
      warn("content.json ya tenía 'currently' — no se sobreescribió");
    }
  } catch (e) {
    warn("content.json inválido: " + e.message);
  }
}

// ═══════════════════════════════════════════════════════
// 7. App.jsx — agregar Currently + AccentColorPicker
// ═══════════════════════════════════════════════════════
const appPath = "src/App.jsx";
if (fs.existsSync(appPath)) {
  let c = fs.readFileSync(appPath, "utf8");
  if (!c.includes("Currently")) {
    c = c.replace(
      /import Testimonials from "\.\/components\/Testimonials";/,
      `import Testimonials from "./components/Testimonials";
import Currently from "./components/Currently";
import AccentColorPicker from "./components/AccentColorPicker";`
    );
    c = c.replace(
      /<Testimonials \/>/,
      `<Currently />
        <Testimonials />`
    );
    c = c.replace(
      /<BottomNav \/>/,
      `<BottomNav />
      <AccentColorPicker />`
    );
    files[appPath] = c;
  }
}

// ═══════════════════════════════════════════════════════
// 8. AdminPanel.jsx — agregar sección Currently
// ═══════════════════════════════════════════════════════
const adminPath = "src/components/Admin/AdminPanel.jsx";
if (fs.existsSync(adminPath)) {
  let c = fs.readFileSync(adminPath, "utf8");
  
  if (!c.includes('key: "currently"')) {
    // Add to SECTIONS
    c = c.replace(
      /(\{ key: "experience", label: "Experience", emoji: "💼" \},)/,
      `$1\n  { key: "currently", label: "Currently", emoji: "🎯" },`
    );
    // Add editor
    c = c.replace(
      /if \(section === "contact"\) return/,
      `if (section === "currently") return (
    <>
      <ObjEditor obj={data} pathPrefix="currently" fields={[
        { key: "title", label: "Título" },
        { key: "subtitle", label: "Subtítulo" },
      ]} />
      <div className="mt-4">
        <h4 className="text-sm font-bold text-indigo-400 mb-2">Items</h4>
        <ArrayEditor array={data.items} pathPrefix="currently.items" itemLabel="Item" fields={[
          { key: "label", label: "Label (Construyendo, Aprendiendo...)" },
          { key: "value", label: "Valor" },
          { key: "emoji", label: "Emoji" },
        ]} />
      </div>
    </>
  );

  if (section === "contact") return`
    );
    files[adminPath] = c;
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
console.log("\x1b[32m  ✅  FASE 15 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("Y probá:");
console.log("  🎨 Botón palette abajo-izquierda → 8 colores");
console.log("  🎯 Sección 'Ahora' entre Experience y Testimonios");
console.log("  📱 Testimonios en mobile → swipe");