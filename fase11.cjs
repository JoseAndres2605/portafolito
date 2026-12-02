// fase11.cjs — Admin login + CursorGlow + TiltCard + SectionHeading + polish
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {};

// ═══════════════════════════════════════════════════════
// CONFIG ADMIN — cambiá la clave acá si querés
// ═══════════════════════════════════════════════════════
const ADMIN_PASSWORD = "joseandres1908";
const SESSION_KEY = "admin_session";

files["src/config/admin.js"] = `// Cambiá esta contraseña cuando quieras
export const ADMIN_PASSWORD = "${ADMIN_PASSWORD}";
export const SESSION_KEY = "${SESSION_KEY}";

export function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "true";
  } catch {
    return false;
  }
}

export function loginAdmin(password) {
  if (password === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "true");
    return true;
  }
  return false;
}

export function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
}
`;

// ═══════════════════════════════════════════════════════
// AdminLogin
// ═══════════════════════════════════════════════════════
files["src/components/Admin/AdminLogin.jsx"] = `import { useState } from "react";
import { motion } from "framer-motion";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { loginAdmin } from "../../config/admin";

export default function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginAdmin(password)) {
      onSuccess();
    } else {
      setError("Contraseña incorrecta");
      setAttempts((a) => a + 1);
      setPassword("");
      setTimeout(() => setError(""), 2500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
            <FaLock className="text-white text-2xl" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Panel Admin</h1>
          <p className="text-sm text-slate-400">Ingresá tu contraseña para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              autoFocus
              className="w-full px-4 py-3 pr-12 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
              aria-label="Mostrar/ocultar"
            >
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-red-400 text-sm text-center"
            >
              {error} {attempts > 2 && \`(\${attempts} intentos)\`}
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium transition-all"
          >
            Ingresar
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          <a href="/" className="hover:text-indigo-400 transition-colors">← Volver al sitio</a>
        </p>
      </motion.div>
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// CursorGlow
// ═══════════════════════════════════════════════════════
files["src/components/CursorGlow.jsx"] = `import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
        style={{
          left: pos.x - 200,
          top: pos.y - 200,
          background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(139,92,246,0.10) 40%, transparent 70%)",
          transition: "left 0.08s ease-out, top 0.08s ease-out",
        }}
      />
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// TiltCard
// ═══════════════════════════════════════════════════════
files["src/components/TiltCard.jsx"] = `import { useRef, useState } from "react";

export default function TiltCard({ children, maxTilt = 8, className = "" }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: \`perspective(1000px) rotateX(\${-y * maxTilt}deg) rotateY(\${x * maxTilt}deg) scale(1.02)\`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0) rotateY(0) scale(1)",
      transition: "transform 0.4s ease-out",
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// SectionHeading mejorado (numerado)
// ═══════════════════════════════════════════════════════
files["src/components/SectionHeading.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SectionHeading({ number, title, subtitle }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="text-center mb-16">
      {number && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 mb-4"
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
          <span className="text-primary font-mono text-sm tracking-wider">{number}</span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-balance"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// AdminPanel con login + logout
// ═══════════════════════════════════════════════════════
const adminPanelBase = fs.existsSync("src/components/Admin/AdminPanel.jsx")
  ? fs.readFileSync("src/components/Admin/AdminPanel.jsx", "utf8")
  : "";

// Reemplazo puntual: importar login gate arriba
let adminPanelNew = adminPanelBase;

// 1. Add imports
adminPanelNew = adminPanelNew.replace(
  /^import \{ useState \} from "react";/m,
  `import { useState, useEffect } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import AdminLogin from "./AdminLogin";
import { isAdminLoggedIn, logoutAdmin } from "../../config/admin";`
);

// 2. Wrap export default in auth gate
adminPanelNew = adminPanelNew.replace(
  /export default function AdminPanel\(\) \{/,
  `export default function AdminPanel() {
  const [authed, setAuthed] = useState(() => isAdminLoggedIn());

  useEffect(() => {
    if (!authed) return;
    setAuthed(true);
  }, []);

  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;
`
);

// 3. Add logout button next to "Ver sitio" in the header
adminPanelNew = adminPanelNew.replace(
  `<a href="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">Ver sitio</a>`,
  `<a href="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">Ver sitio</a>
            <button onClick={() => { logoutAdmin(); setAuthed(false); }} className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm flex items-center gap-1"><FaSignOutAlt /> Salir</button>`
);

files["src/components/Admin/AdminPanel.jsx"] = adminPanelNew;

// ═══════════════════════════════════════════════════════
// Projects con TiltCard
// ═══════════════════════════════════════════════════════
const projectsBase = fs.existsSync("src/components/Projects.jsx")
  ? fs.readFileSync("src/components/Projects.jsx", "utf8")
  : "";

let projectsNew = projectsBase;
projectsNew = projectsNew.replace(
  /^import \{ FaGithub, FaExternalLinkAlt \} from "react-icons\/fa";/m,
  `import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";`
);

// Wrap article in TiltCard + replace h2/p header with SectionHeading
projectsNew = projectsNew.replace(
  /<motion\.h2[\s\S]*?<\/motion\.p>\s*/,
  `<SectionHeading number="04" title="Proyectos" subtitle="Algunos trabajos que me enorgullecen" />\n\n      `
);

files["src/components/Projects.jsx"] = projectsNew;

// ═══════════════════════════════════════════════════════
// App.jsx — add CursorGlow
// ═══════════════════════════════════════════════════════
const appBase = fs.existsSync("src/App.jsx")
  ? fs.readFileSync("src/App.jsx", "utf8")
  : "";

let appNew = appBase;
if (!appNew.includes("CursorGlow")) {
  appNew = appNew.replace(
    /import ScrollToTop from "\.\/components\/ScrollToTop";/,
    `import ScrollToTop from "./components/ScrollToTop";
import CursorGlow from "./components/CursorGlow";`
  );
  appNew = appNew.replace(
    /<Preloader \/>/,
    `<Preloader />
      <CursorGlow />`
  );
}
files["src/App.jsx"] = appNew;

// ═══════════════════════════════════════════════════════
// index.css — micro-interacciones
// ═══════════════════════════════════════════════════════
const cssBase = fs.existsSync("src/index.css")
  ? fs.readFileSync("src/index.css", "utf8")
  : "";

let cssNew = cssBase;
if (!cssNew.includes("/* fase11 */")) {
  cssNew += `

/* fase11 — micro-interacciones */
@layer utilities {
  .animate-in {
    animation: fadeUp 0.6s ease-out both;
  }
  .text-balance {
    text-wrap: balance;
  }
}

/* smooth hover para cards */
.tilt-wrap {
  transition: box-shadow 0.3s ease;
}
.tilt-wrap:hover {
  box-shadow: 0 20px 40px -12px rgba(99, 102, 241, 0.2);
}

/* disable cursor glow in print */
@media print {
  .cursor-glow { display: none !important; }
}
`;
}
files["src/index.css"] = cssNew;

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
console.log("\x1b[32m  ✅  FASE 11 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Contraseña del admin: \x1b[33m${ADMIN_PASSWORD}\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("Y abrí:");
console.log("  http://localhost:3000/#admin   → login");