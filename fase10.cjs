// fase10.cjs — ADMIN PANEL completo + migración de TODO el contenido a content.json
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {};

// ═══════════════════════════════════════════════════════
// 1. CONTENT.JSON — toda la data editable
// ═══════════════════════════════════════════════════════
files["src/data/content.json"] = JSON.stringify({
  perfil: {
    nombre: "José Andrés",
    nombreCompleto: "José Andrés Pérez",
    rol: "Full Stack Developer",
    bio: "Construyo aplicaciones web modernas, rápidas y con buena UX.",
    ubicacion: "Colombia",
    disponible: true,
    github: "joseandresdev",
    linkedin: "joseandresdev",
    email: "tu@email.com",
  },
  hero: {
    greeting: "¡Hola! Soy",
    roles: ["Full Stack Developer", "Frontend Engineer", "Backend Developer", "Problem Solver"],
    greetingEn: "Hi! I'm",
    rolesEn: ["Full Stack Developer", "Frontend Engineer", "Backend Developer", "Problem Solver"],
    projectsBtn: "Ver proyectos",
    contactBtn: "Contactame",
    projectsBtnEn: "See projects",
    contactBtnEn: "Contact me",
    bioEn: "I build modern, fast web apps with great UX.",
  },
  about: {
    title: "Sobre mí",
    subtitle: "Un poco sobre quién soy y cómo trabajo",
    paragraphs: [
      "Soy desarrollador full stack apasionado por crear experiencias web que se sientan rápidas y naturales. Me gusta resolver problemas reales con código limpio y buen diseño.",
      "Cuando no estoy programando, estoy aprendiendo nuevas tecnologías, contribuyendo a open source o experimentando con side projects.",
    ],
    highlights: [
      { title: "Código limpio", desc: "Escribo código mantenible, testeable y escalable.", icon: "FaCode" },
      { title: "Performance", desc: "Optimizo cada milisegundo para una UX fluida.", icon: "FaRocket" },
      { title: "Producto", desc: "Pienso en el usuario final, no solo en la feature.", icon: "FaLightbulb" },
    ],
  },
  stats: [
    { label: "Años de experiencia", value: 3, suffix: "+", icon: "FaCode" },
    { label: "Proyectos completados", value: 25, suffix: "+", icon: "FaProjectDiagram" },
    { label: "Clientes felices", value: 15, suffix: "+", icon: "FaUsers" },
    { label: "Cafés tomados", value: 999, suffix: "+", icon: "FaCoffee" },
  ],
  skills: [
    { name: "React", icon: "FaReact", color: "#61DAFB" },
    { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
    { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
    { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
    { name: "Express", icon: "SiExpress", color: "#888888" },
    { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
    { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
    { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
    { name: "HTML5", icon: "FaHtml5", color: "#E34F26" },
    { name: "CSS3", icon: "FaCss3Alt", color: "#1572B6" },
    { name: "Python", icon: "FaPython", color: "#3776AB" },
    { name: "Git", icon: "FaGitAlt", color: "#F05032" },
    { name: "Docker", icon: "FaDocker", color: "#2496ED" },
    { name: "AWS", icon: "FaAws", color: "#FF9900" },
  ],
  marquee: [
    { name: "React", icon: "FaReact", color: "#61DAFB" },
    { name: "Next.js", icon: "SiNextdotjs", color: "#000000" },
    { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
    { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
    { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
    { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
    { name: "Docker", icon: "FaDocker", color: "#2496ED" },
    { name: "AWS", icon: "FaAws", color: "#FF9900" },
    { name: "Git", icon: "FaGitAlt", color: "#F05032" },
    { name: "Vite", icon: "SiVite", color: "#646CFF" },
  ],
  projects: [
    {
      title: "Proyecto Uno",
      desc: "App web para gestionar tareas con autenticación y colaboración en tiempo real.",
      tech: ["React", "Node.js", "MongoDB"],
      category: "Full Stack",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800",
      github: "https://github.com/joseandresdev/proyecto1",
      demo: "https://proyecto1.com",
    },
    {
      title: "Proyecto Dos",
      desc: "Dashboard analítico con gráficos interactivos y visualización de datos en vivo.",
      tech: ["React", "D3.js", "Tailwind"],
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
      github: "https://github.com/joseandresdev/proyecto2",
      demo: "https://proyecto2.com",
    },
    {
      title: "Proyecto Tres",
      desc: "API RESTful con autenticación JWT, rate limiting y documentación Swagger.",
      tech: ["Node.js", "Express", "PostgreSQL"],
      category: "Backend",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
      github: "https://github.com/joseandresdev/proyecto3",
      demo: "https://proyecto3.com",
    },
  ],
  experience: [
    { type: "work", title: "Desarrollador Full Stack", company: "Empresa Actual", period: "2023 — Presente", desc: "Desarrollo de aplicaciones web con React y Node.js." },
    { type: "work", title: "Frontend Developer", company: "Empresa Anterior", period: "2021 — 2023", desc: "Construí interfaces con React, mejoré la performance en 40%." },
    { type: "edu", title: "Ingeniería en Sistemas", company: "Tu Universidad", period: "2017 — 2021", desc: "Graduado con honores." },
  ],
  testimonials: [
    { name: "Cliente Uno", role: "CTO @ Empresa X", text: "Trabajar con él fue un antes y un después. Entregó antes de tiempo y con calidad impecable.", rating: 5 },
    { name: "Cliente Dos", role: "Founder @ Startup Y", text: "Entendió el producto desde el primer día. Mejoramos la conversión en un 40%.", rating: 5 },
    { name: "Colega Tres", role: "Tech Lead @ Empresa Z", text: "Uno de los devs más sólidos con los que trabajé. Código limpio y buen ojo para UX.", rating: 5 },
  ],
  contact: {
    title: "Contacto",
    subtitle: "¿Tenés un proyecto en mente? ¡Hablemos!",
    heading: "Hablemos",
    description: "Estoy disponible para proyectos freelance, colaboraciones o simplemente para charlar sobre tech. Respondo en menos de 24hs.",
  },
  footer: {
    tagline: "Hecho con",
    taglineEnd: "y mucho café",
    credit: "Soumyajit Behera",
    creditUrl: "https://github.com/soumyajit4419/Portfolio",
  },
  seo: {
    title: "José Andrés | Full Stack Developer",
    description: "Portafolio de José Andrés — Full Stack Developer especializado en React, Node.js.",
    siteUrl: "https://portafolito.vercel.app",
  },
}, null, 2);

// ═══════════════════════════════════════════════════════
// 2. CONTENT CONTEXT
// ═══════════════════════════════════════════════════════
files["src/context/ContentContext.jsx"] = `import { createContext, useContext, useState, useEffect } from "react";
import DEFAULTS from "../data/content.json";

const ContentContext = createContext();

const STORAGE_KEY = "portfolio_content";

function deepMerge(base, override) {
  if (Array.isArray(base)) return override ?? base;
  if (typeof base !== "object" || base === null) return override ?? base;
  const out = { ...base };
  for (const k of Object.keys(override || {})) {
    out[k] = deepMerge(base[k], override[k]);
  }
  return out;
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return deepMerge(DEFAULTS, JSON.parse(stored));
    } catch {}
    return DEFAULTS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  const update = (pathStr, value) => {
    setContent((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = pathStr.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        if (obj[k] == null) obj[k] = {};
        obj = obj[k];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(DEFAULTS);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (text) => {
    try {
      const parsed = JSON.parse(text);
      const merged = deepMerge(DEFAULTS, parsed);
      setContent(merged);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <ContentContext.Provider value={{ content, update, reset, exportJSON, importJSON }}>
      {children}
    </ContentContext.Provider>
  );
}

export const useContent = () => useContext(ContentContext);
`;

// ═══════════════════════════════════════════════════════
// 3. UTILS: icon map
// ═══════════════════════════════════════════════════════
files["src/utils/iconMap.jsx"] = `import * as Fa from "react-icons/fa";
import * as Si from "react-icons/si";

export function getIcon(name, fallback = "FaCode") {
  return Fa[name] || Si[name] || Fa[fallback] || Fa.FaCode;
}
`;

// ═══════════════════════════════════════════════════════
// 4. ADMIN PANEL
// ═══════════════════════════════════════════════════════
files["src/components/Admin/AdminPanel.jsx"] = `import { useState } from "react";
import { useContent } from "../../context/ContentContext";

const SECTIONS = [
  { key: "perfil", label: "Perfil" },
  { key: "hero", label: "Hero" },
  { key: "about", label: "About" },
  { key: "stats", label: "Stats" },
  { key: "skills", label: "Skills" },
  { key: "marquee", label: "Marquee" },
  { key: "projects", label: "Projects" },
  { key: "experience", label: "Experience" },
  { key: "testimonials", label: "Testimonials" },
  { key: "contact", label: "Contact" },
  { key: "footer", label: "Footer" },
  { key: "seo", label: "SEO" },
];

const inp = "w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none";
const lbl = "block text-xs font-medium text-slate-400 mb-1";

function Field({ label, value, onChange, textarea, rows = 3, type = "text" }) {
  return (
    <div className="mb-3">
      <label className={lbl}>{label}</label>
      {textarea ? (
        <textarea rows={rows} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inp} />
      ) : (
        <input type={type} value={value ?? ""} onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)} className={inp} />
      )}
    </div>
  );
}

function ObjEditor({ obj, pathPrefix, fields }) {
  const { update } = useContent();
  return (
    <div className="grid md:grid-cols-2 gap-3">
      {fields.map((f) => (
        <Field
          key={f.key}
          label={f.label}
          value={obj[f.key]}
          onChange={(v) => update(\`\${pathPrefix}.\${f.key}\`, v)}
          textarea={f.textarea}
          rows={f.rows}
          type={f.type}
        />
      ))}
    </div>
  );
}

function ArrayEditor({ array, pathPrefix, fields, itemLabel = "Item" }) {
  const { update } = useContent();
  const setItem = (idx, key, val) => {
    const next = array.map((it, i) => (i === idx ? { ...it, [key]: val } : it));
    update(pathPrefix, next);
  };
  const remove = (idx) => update(pathPrefix, array.filter((_, i) => i !== idx));
  const add = () => {
    const empty = {};
    fields.forEach((f) => (empty[f.key] = f.type === "number" ? 0 : ""));
    update(pathPrefix, [...array, empty]);
  };
  const moveUp = (idx) => {
    if (idx === 0) return;
    const next = [...array];
    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
    update(pathPrefix, next);
  };
  return (
    <div className="space-y-4">
      {array.map((item, idx) => (
        <div key={idx} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-indigo-400">#{idx + 1} {itemLabel}</span>
            <div className="flex gap-2">
              <button onClick={() => moveUp(idx)} className="text-xs px-2 py-1 rounded bg-slate-700 hover:bg-slate-600">↑</button>
              <button onClick={() => remove(idx)} className="text-xs px-2 py-1 rounded bg-red-600 hover:bg-red-500">Borrar</button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-2">
            {fields.map((f) => (
              <Field key={f.key} label={f.label} value={item[f.key]}
                onChange={(v) => setItem(idx, f.key, v)}
                textarea={f.textarea} rows={f.rows} type={f.type} />
            ))}
          </div>
        </div>
      ))}
      <button onClick={add} className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm">
        + Agregar {itemLabel}
      </button>
    </div>
  );
}

function StringArrayEditor({ array, pathPrefix, label }) {
  const { update } = useContent();
  return (
    <div className="mb-3">
      <label className={lbl}>{label}</label>
      {array.map((v, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <input value={v} onChange={(e) => { const next = [...array]; next[i] = e.target.value; update(pathPrefix, next); }} className={inp} />
          <button onClick={() => update(pathPrefix, array.filter((_, idx) => idx !== i))} className="px-3 rounded bg-red-600 text-white text-xs">✕</button>
        </div>
      ))}
      <button onClick={() => update(pathPrefix, [...array, ""])} className="text-xs px-3 py-1 rounded bg-slate-700 hover:bg-slate-600 text-white">+ Agregar</button>
    </div>
  );
}

function SectionBody({ section }) {
  const { content, update } = useContent();
  const data = content[section];

  if (section === "perfil") return <ObjEditor obj={data} pathPrefix="perfil" fields={[
    { key: "nombre", label: "Nombre corto" },
    { key: "nombreCompleto", label: "Nombre completo" },
    { key: "rol", label: "Rol" },
    { key: "ubicacion", label: "Ubicación" },
    { key: "github", label: "GitHub (usuario)" },
    { key: "linkedin", label: "LinkedIn (handle)" },
    { key: "email", label: "Email", type: "email" },
    { key: "bio", label: "Bio corta", textarea: true, rows: 2 },
  ]} />;

  if (section === "hero") return (
    <>
      <ObjEditor obj={data} pathPrefix="hero" fields={[
        { key: "greeting", label: "Saludo (ES)" },
        { key: "greetingEn", label: "Greeting (EN)" },
        { key: "projectsBtn", label: "Botón proyectos (ES)" },
        { key: "contactBtn", label: "Botón contacto (ES)" },
        { key: "projectsBtnEn", label: "Projects btn (EN)" },
        { key: "contactBtnEn", label: "Contact btn (EN)" },
        { key: "bioEn", label: "Bio (EN)", textarea: true, rows: 2 },
      ]} />
      <div className="my-4 border-t border-slate-700 pt-4">
        <StringArrayEditor array={data.roles} pathPrefix="hero.roles" label="Roles animados (ES)" />
        <StringArrayEditor array={data.rolesEn} pathPrefix="hero.rolesEn" label="Roles animados (EN)" />
      </div>
    </>
  );

  if (section === "about") return (
    <>
      <ObjEditor obj={data} pathPrefix="about" fields={[
        { key: "title", label: "Título" },
        { key: "subtitle", label: "Subtítulo" },
      ]} />
      <StringArrayEditor array={data.paragraphs} pathPrefix="about.paragraphs" label="Párrafos" />
      <div className="mt-4">
        <h4 className="text-sm font-bold text-indigo-400 mb-2">Highlights</h4>
        <ArrayEditor array={data.highlights} pathPrefix="about.highlights" itemLabel="Highlight" fields={[
          { key: "title", label: "Título" },
          { key: "desc", label: "Descripción" },
          { key: "icon", label: "Icono (FaCode, FaRocket...)" },
        ]} />
      </div>
    </>
  );

  if (section === "stats") return <ArrayEditor array={data} pathPrefix="stats" itemLabel="Stat" fields={[
    { key: "label", label: "Label" },
    { key: "value", label: "Valor", type: "number" },
    { key: "suffix", label: "Sufijo (+, %, etc)" },
    { key: "icon", label: "Icono" },
  ]} />;

  if (section === "skills" || section === "marquee") return <ArrayEditor array={data} pathPrefix={section} itemLabel="Tech" fields={[
    { key: "name", label: "Nombre" },
    { key: "icon", label: "Icono (FaReact, SiTailwindcss...)" },
    { key: "color", label: "Color (hex)" },
  ]} />;

  if (section === "projects") return <ArrayEditor array={data} pathPrefix="projects" itemLabel="Proyecto" fields={[
    { key: "title", label: "Título" },
    { key: "desc", label: "Descripción", textarea: true, rows: 2 },
    { key: "category", label: "Categoría" },
    { key: "image", label: "URL imagen" },
    { key: "github", label: "GitHub URL" },
    { key: "demo", label: "Demo URL" },
  ]} />;

  if (section === "experience") return <ArrayEditor array={data} pathPrefix="experience" itemLabel="Item" fields={[
    { key: "type", label: "Tipo (work/edu)" },
    { key: "title", label: "Título" },
    { key: "company", label: "Empresa / Institución" },
    { key: "period", label: "Período" },
    { key: "desc", label: "Descripción", textarea: true, rows: 2 },
  ]} />;

  if (section === "testimonials") return <ArrayEditor array={data} pathPrefix="testimonials" itemLabel="Testimonio" fields={[
    { key: "name", label: "Nombre" },
    { key: "role", label: "Rol / Empresa" },
    { key: "text", label: "Texto", textarea: true, rows: 3 },
    { key: "rating", label: "Rating (1-5)", type: "number" },
  ]} />;

  if (section === "contact") return <ObjEditor obj={data} pathPrefix="contact" fields={[
    { key: "title", label: "Título" },
    { key: "subtitle", label: "Subtítulo" },
    { key: "heading", label: "Heading interior" },
    { key: "description", label: "Descripción", textarea: true, rows: 3 },
  ]} />;

  if (section === "footer") return <ObjEditor obj={data} pathPrefix="footer" fields={[
    { key: "tagline", label: "Tagline" },
    { key: "taglineEnd", label: "Tagline final" },
    { key: "credit", label: "Crédito nombre" },
    { key: "creditUrl", label: "Crédito URL" },
  ]} />;

  if (section === "seo") return <ObjEditor obj={data} pathPrefix="seo" fields={[
    { key: "title", label: "Título SEO" },
    { key: "description", label: "Descripción SEO", textarea: true, rows: 2 },
    { key: "siteUrl", label: "URL del sitio" },
  ]} />;

  return <p className="text-slate-500">Sección {section} no configurada</p>;
}

export default function AdminPanel() {
  const { exportJSON, reset, importJSON } = useContent();
  const [active, setActive] = useState("perfil");
  const [msg, setMsg] = useState("");

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const success = importJSON(ev.target.result);
      setMsg(success ? "✓ Importado" : "✗ JSON inválido");
      setTimeout(() => setMsg(""), 2500);
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Panel Admin
            </h1>
            <p className="text-sm text-slate-400">Editá todo el contenido · Cambios en vivo</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">Ver sitio</a>
            <button onClick={exportJSON} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm">⬇ Exportar JSON</button>
            <label className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm cursor-pointer">
              ⬆ Importar
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={() => { if (confirm("¿Resetear TODO a los valores por defecto?")) reset(); }}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm">↺ Reset</button>
          </div>
        </div>

        {msg && <div className="mb-4 p-3 rounded-lg bg-slate-800 text-sm">{msg}</div>}

        <div className="grid md:grid-cols-4 gap-6">
          <nav className="md:col-span-1 space-y-1">
            {SECTIONS.map((s) => (
              <button key={s.key} onClick={() => setActive(s.key)}
                className={\`w-full text-left px-4 py-2 rounded-lg text-sm transition-colors \${active === s.key ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}\`}>
                {s.label}
              </button>
            ))}
          </nav>

          <div className="md:col-span-3 p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">{SECTIONS.find(s => s.key === active)?.label}</h2>
            <SectionBody section={active} />

            <div className="mt-8 pt-6 border-t border-slate-800">
              <p className="text-xs text-slate-500 mb-2">
                💡 Los cambios se guardan automáticamente en tu navegador. Para publicarlos en producción:
              </p>
              <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
                <li>Click <b>Exportar JSON</b></li>
                <li>Reemplazá <code className="text-indigo-400">src/data/content.json</code> con el archivo descargado</li>
                <li><code className="text-indigo-400">git add . && git commit -m "actualizar contenido" && git push</code></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 5. MAIN.JSX — add ContentProvider
// ═══════════════════════════════════════════════════════
files["src/main.jsx"] = `import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ContentProvider } from "./context/ContentContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <ContentProvider>
          <LanguageProvider>
            <App />
          </LanguageProvider>
        </ContentProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
`;

// ═══════════════════════════════════════════════════════
// 6. APP.JSX — #admin route
// ═══════════════════════════════════════════════════════
files["src/App.jsx"] = `import { useState, useEffect } from "react";
import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
import ScrollProgress from "./components/ScrollProgress";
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
import AdminPanel from "./components/Admin/AdminPanel";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === "#admin");

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === "#admin");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (isAdmin) return <AdminPanel />;

  return (
    <div className="min-h-screen">
      <Preloader />
      <ScrollProgress />
      <BackgroundBlobs />
      <Navbar />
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
`;

console.log("Archivos base escritos. Componentes faltan...");
// Componentes continúan en Parte 2 (siguiente mensaje)