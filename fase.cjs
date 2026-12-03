// fase15.cjs — Color picker universal + UI/UX polish
const fs = require("fs");

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);
const warn = (m) => console.log(`\x1b[33m  ⚠ ${m}\x1b[0m`);

// ═══════════════════════════════════════════════════════
// 1. ColorThemePicker.jsx
// ═══════════════════════════════════════════════════════
const picker = `import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPalette, FaCheck, FaUndo, FaTimes } from "react-icons/fa";

// Paletas curadas para la identidad editorial
const PRESETS = [
  { id: "terracota", name: "Terracota", primary: "#C2410C", accent: "#EA580C" },
  { id: "borgona",   name: "Borgoña",   primary: "#7F1D1D", accent: "#B91C1C" },
  { id: "oliva",     name: "Oliva",     primary: "#4D7C0F", accent: "#65A30D" },
  { id: "oceano",    name: "Océano",    primary: "#0369A1", accent: "#0891B2" },
  { id: "lavanda",   name: "Lavanda",   primary: "#7C3AED", accent: "#9333EA" },
  { id: "rosa",      name: "Rosa",      primary: "#BE185D", accent: "#DB2777" },
  { id: "ambar",     name: "Ámbar",     primary: "#B45309", accent: "#D97706" },
  { id: "bosque",    name: "Bosque",    primary: "#166534", accent: "#15803D" },
  { id: "carbon",    name: "Carbón",    primary: "#44403C", accent: "#57534E" },
  { id: "indigo",    name: "Índigo",    primary: "#4338CA", accent: "#6366F1" },
];

const STORAGE_KEY = "theme_primary";

// ─── Utilidades de color ──────────────────────────────
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * c).toString(16).padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
}

function deriveAccent(hex) {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const newHue = (h + 25) % 360;
  const newLight = Math.max(30, Math.min(65, l + (l > 50 ? -10 : 10)));
  return hslToHex(newHue, s, newLight);
}

function hexToRgbSpace(hex) {
  const { r, g, b } = hexToRgb(hex);
  return r + " " + g + " " + b;
}

// ─── Aplicar tema ─────────────────────────────────────
function applyTheme(primaryHex, accentHex) {
  const primary = primaryHex || "#C2410C";
  const accent = accentHex || deriveAccent(primary);

  document.documentElement.style.setProperty("--primary-rgb", hexToRgbSpace(primary));
  document.documentElement.style.setProperty("--accent-rgb", hexToRgbSpace(accent));

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", primary);

  localStorage.setItem(STORAGE_KEY, primary);
}

export default function ColorThemePicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("#C2410C");
  const [custom, setCustom] = useState("#C2410C");
  const ref = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setCurrent(saved);
      setCustom(saved);
      applyTheme(saved);
    }
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  const selectPreset = (preset) => {
    setCurrent(preset.primary);
    setCustom(preset.primary);
    applyTheme(preset.primary, preset.accent);
  };

  const handleCustom = (hex) => {
    setCustom(hex);
    setCurrent(hex);
    applyTheme(hex);
  };

  const reset = () => {
    setCurrent("#C2410C");
    setCustom("#C2410C");
    applyTheme("#C2410C", "#EA580C");
  };

  return (
    <div ref={ref} className="fixed bottom-24 left-4 lg:bottom-6 lg:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="absolute bottom-16 left-0 w-[280px] rounded-2xl bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-light-border dark:border-dark-border">
              <div>
                <p className="font-serif text-sm font-medium text-ink dark:text-slate-100">
                  Color del sitio
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-500 mt-0.5">
                  Tu preferencia
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-ink dark:hover:text-slate-100 hover:bg-light-border dark:hover:bg-dark-border transition-colors"
                aria-label="Cerrar"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            {/* Presets */}
            <div className="p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-500 mb-3">
                Paletas curadas
              </p>
              <div className="grid grid-cols-5 gap-2.5">
                {PRESETS.map((preset) => {
                  const isActive = current.toLowerCase() === preset.primary.toLowerCase();
                  return (
                    <button
                      key={preset.id}
                      onClick={() => selectPreset(preset)}
                      className="relative aspect-square rounded-xl transition-all hover:scale-110 hover:shadow-lg group"
                      style={{
                        background: "linear-gradient(135deg, " + preset.primary + ", " + preset.accent + ")",
                      }}
                      title={preset.name}
                      aria-label={preset.name}
                    >
                      {isActive && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md">
                            <FaCheck className="text-[8px] text-stone-900" />
                          </span>
                        </motion.span>
                      )}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-0.5 rounded bg-ink dark:bg-slate-100 text-white dark:text-ink text-[9px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {preset.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom color */}
            <div className="px-4 pb-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-500 mb-3">
                Color personalizado
              </p>
              <div className="flex items-center gap-3">
                <label
                  className="relative w-12 h-12 rounded-xl overflow-hidden cursor-pointer shadow-inner ring-1 ring-light-border dark:ring-dark-border flex-shrink-0"
                  style={{ backgroundColor: custom }}
                >
                  <input
                    type="color"
                    value={custom}
                    onChange={(e) => handleCustom(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    aria-label="Elegir color personalizado"
                  />
                </label>
                <div className="flex-1">
                  <p className="font-mono text-xs font-medium text-ink dark:text-slate-100 uppercase">
                    {custom}
                  </p>
                  <p className="text-[10px] text-stone-500 dark:text-stone-500">
                    Toca el cuadrado para elegir cualquier color
                  </p>
                </div>
              </div>
            </div>

            {/* Reset */}
            <div className="px-4 py-3 border-t border-light-border dark:border-dark-border bg-light-border/30 dark:bg-dark-border/30">
              <button
                onClick={reset}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-primary transition-colors"
              >
                <FaUndo className="text-[10px]" />
                Volver al terracota original
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen(!open)}
        className="relative w-12 h-12 rounded-full shadow-xl shadow-primary/25 flex items-center justify-center text-white overflow-hidden group"
        style={{
          background: "linear-gradient(135deg, rgb(var(--primary-rgb)), rgb(var(--accent-rgb)))",
        }}
        aria-label="Cambiar color del sitio"
        title="Cambiar color del sitio"
      >
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          <FaPalette className="text-lg drop-shadow" />
        </motion.span>
        <span className="absolute inset-0 bg-white/0 group-hover:bg-white/15 transition-colors" />
      </motion.button>
    </div>
  );
}
`;
fs.writeFileSync("src/components/ColorThemePicker.jsx", picker, "utf8");
ok("ColorThemePicker.jsx creado (10 presets + color picker nativo)");

// ═══════════════════════════════════════════════════════
// 2. App.jsx — agregar picker
// ═══════════════════════════════════════════════════════
let app = fs.readFileSync("src/App.jsx", "utf8");

if (!app.includes("ColorThemePicker")) {
  app = app.replace(
    /import ScrollToTop from "\.\/components\/ScrollToTop";/,
    'import ScrollToTop from "./components/ScrollToTop";\nimport ColorThemePicker from "./components/ColorThemePicker";'
  );
  app = app.replace(
    /<ScrollToTop \/>/,
    '<ScrollToTop />\n      <ColorThemePicker />'
  );
  fs.writeFileSync("src/App.jsx", app, "utf8");
  ok("App.jsx: ColorThemePicker integrado");
} else {
  warn("App.jsx: ColorThemePicker ya estaba integrado");
}

// ═══════════════════════════════════════════════════════
// 3. index.css — polish completo
// ═══════════════════════════════════════════════════════
let css = fs.readFileSync("src/index.css", "utf8");

if (!css.includes("/* fase15 */")) {
  css += `

/* fase15 — polish UI/UX universal */

/* ─── Transiciones refinadas (cubic-bezier) ─── */
:root {
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}

* {
  transition-timing-function: var(--ease-smooth);
}

/* ─── Glow sutil de secciones (respira con --primary-rgb) ─── */
#home {
  background: radial-gradient(
    ellipse 80% 60% at 50% 30%,
    rgb(var(--primary-rgb) / 0.05),
    transparent 70%
  );
  transition: background 0.6s var(--ease-smooth);
}

#about,
#lunify,
#projects,
#tecnologia,
#diario,
#currently,
#contact {
  position: relative;
}

#about::before,
#lunify::before,
#projects::before,
#tecnologia::before,
#currently::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse 60% 40% at 15% 20%,
    rgb(var(--primary-rgb) / 0.03),
    transparent 60%
  );
  transition: background 0.6s var(--ease-smooth);
  z-index: 0;
}

#about > *,
#lunify > *,
#projects > *,
#tecnologia > *,
#currently > * {
  position: relative;
  z-index: 1;
}

/* ─── Botón primario refinado ─── */
.btn-primary {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  box-shadow: 0 1px 2px rgb(var(--primary-rgb) / 0.2),
              0 4px 12px rgb(var(--primary-rgb) / 0.15);
  transition: all 0.25s var(--ease-smooth);
}

.btn-primary::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.25),
    transparent
  );
  transition: left 0.6s var(--ease-smooth);
  z-index: 1;
}

.btn-primary:hover {
  box-shadow: 0 4px 8px rgb(var(--primary-rgb) / 0.25),
              0 12px 24px rgb(var(--primary-rgb) / 0.2);
  transform: translateY(-2px);
}

.btn-primary:hover::before {
  left: 100%;
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 1px 2px rgb(var(--primary-rgb) / 0.2);
}

/* ─── Cards: elevación elegante al hover ─── */
.group:hover img {
  filter: brightness(1.03);
}

article.group,
a.group {
  transition: transform 0.35s var(--ease-smooth);
}

article.group:hover,
a.group:hover {
  transform: translateY(-3px);
}

/* ─── Links con underline animado (micro-interacción) ─── */
a:not([class*="btn"]):not([class*="rounded"]):not([href^="mailto"]):not([href^="#"]):hover {
  transition: color 0.2s var(--ease-smooth);
}

/* ─── Focus ring refinado ─── */
*:focus-visible {
  outline: 2px solid rgb(var(--primary-rgb));
  outline-offset: 3px;
  border-radius: 6px;
  transition: outline-offset 0.15s var(--ease-smooth);
}

/* ─── Scrollbar que sigue el color elegido ─── */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(
    to bottom,
    rgb(var(--primary-rgb) / 0.7),
    rgb(var(--accent-rgb) / 0.7)
  );
  border-radius: 5px;
  border: 2px solid transparent;
  background-clip: padding-box;
  transition: background 0.3s var(--ease-smooth);
}
::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(
    to bottom,
    rgb(var(--primary-rgb)),
    rgb(var(--accent-rgb))
  );
  background-clip: padding-box;
}

/* ─── Selección de texto con el color activo ─── */
::selection {
  background: rgb(var(--primary-rgb) / 0.2);
  color: inherit;
}

/* ─── Imágenes: suavizado universal ─── */
img {
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}

/* ─── Inputs: focus con color activo ─── */
input:focus,
textarea:focus {
  border-color: rgb(var(--primary-rgb));
  transition: border-color 0.2s var(--ease-smooth);
}

/* ─── Navbar: sombra suave cuando scrolleas ─── */
nav.fixed {
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
}

/* ─── Headings: balance tipográfico ─── */
h1, h2, h3 {
  text-wrap: balance;
}

p {
  text-wrap: pretty;
}

/* ─── Reducción de motion respetada ─── */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;
  fs.writeFileSync("src/index.css", css, "utf8");
  ok("index.css: polish completo (glows, botones, cards, scrollbar, focus)");
} else {
  warn("index.css: bloque fase15 ya existía");
}

// ═══════════════════════════════════════════════════════
// 4. Verificaciones
// ═══════════════════════════════════════════════════════
console.log("");

if (fs.existsSync("src/components/ColorThemePicker.jsx")) {
  ok("Verificación: ColorThemePicker.jsx existe");
}

const appCheck = fs.readFileSync("src/App.jsx", "utf8");
if (appCheck.includes("ColorThemePicker")) {
  ok("Verificación: picker integrado en App.jsx");
}

const cssCheck = fs.readFileSync("src/index.css", "utf8");
if (cssCheck.includes("/* fase15")) {
  ok("Verificación: polish CSS aplicado");
}

// Verificar que --primary-rgb existe en :root
if (cssCheck.includes("--primary-rgb")) {
  ok("Verificación: variables CSS de color presentes");
} else {
  warn("⚠️ No encontré --primary-rgb en index.css — el picker no podrá cambiar color");
}

console.log("");
console.log("\x1b[32m════════════════════════════════════════════\x1b[0m");
console.log("\x1b[32m  ✅  FASE 15 COMPLETA\x1b[0m");
console.log("\x1b[32m════════════════════════════════════════════\x1b[0m");
console.log("");
console.log("\x1b[33mCómo funciona:\x1b[0m");
console.log("  🎨 Botón flotante abajo-izquierda");
console.log("  🎨 10 paletas curadas (terracota, borgoña, oliva, océano...)");
console.log("  🎨 Color picker nativo para elegir CUALQUIER color");
console.log("  🎨 Todo el sitio (botones, glows, scrollbar) se adapta");
console.log("  🎨 Se guarda en tu navegador");
console.log("  🎨 Reset al terracota original");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");