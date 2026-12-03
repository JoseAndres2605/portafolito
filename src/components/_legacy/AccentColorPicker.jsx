import { useState, useEffect, useRef } from "react";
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
                    background: `linear-gradient(135deg, ${theme.swatch}, ${theme.swatch}dd)`,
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
