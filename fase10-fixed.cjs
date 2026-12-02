// fase10-fixed.cjs — Admin completo + migración de TODOS los componentes a content.json
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {};

// ═══════════════════════════════════════════════════════
// content.json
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
    greetingEn: "Hi! I'm",
    roles: ["Full Stack Developer", "Frontend Engineer", "Backend Developer", "Problem Solver"],
    rolesEn: ["Full Stack Developer", "Frontend Engineer", "Backend Developer", "Problem Solver"],
    bioEn: "I build modern, fast web apps with great UX.",
    projectsBtn: "Ver proyectos",
    projectsBtnEn: "See projects",
    contactBtn: "Contactame",
    contactBtnEn: "Contact me",
  },
  about: {
    title: "Sobre mí",
    subtitle: "Un poco sobre quién soy y cómo trabajo",
    paragraphs: [
      "Soy desarrollador full stack apasionado por crear experiencias web que se sientan rápidas y naturales. Me gusta resolver problemas reales con código limpio y buen diseño.",
      "Cuando no estoy programando, estoy aprendiendo nuevas tecnologías, contribuyendo a open source o experimentando con side projects."
    ],
    highlights: [
      { title: "Código limpio", desc: "Escribo código mantenible, testeable y escalable.", icon: "FaCode" },
      { title: "Performance", desc: "Optimizo cada milisegundo para una UX fluida.", icon: "FaRocket" },
      { title: "Producto", desc: "Pienso en el usuario final, no solo en la feature.", icon: "FaLightbulb" }
    ]
  },
  stats: [
    { label: "Años de experiencia", value: 3, suffix: "+", icon: "FaCode" },
    { label: "Proyectos completados", value: 25, suffix: "+", icon: "FaProjectDiagram" },
    { label: "Clientes felices", value: 15, suffix: "+", icon: "FaUsers" },
    { label: "Cafés tomados", value: 999, suffix: "+", icon: "FaCoffee" }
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
    { name: "AWS", icon: "FaAws", color: "#FF9900" }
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
    { name: "Vite", icon: "SiVite", color: "#646CFF" }
  ],
  projects: [
    { title: "Proyecto Uno", desc: "App web para gestionar tareas con autenticación y colaboración en tiempo real.", tech: ["React", "Node.js", "MongoDB"], category: "Full Stack", image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800", github: "https://github.com/joseandresdev/proyecto1", demo: "https://proyecto1.com" },
    { title: "Proyecto Dos", desc: "Dashboard analítico con gráficos interactivos y visualización de datos en vivo.", tech: ["React", "D3.js", "Tailwind"], category: "Frontend", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800", github: "https://github.com/joseandresdev/proyecto2", demo: "https://proyecto2.com" },
    { title: "Proyecto Tres", desc: "API RESTful con autenticación JWT, rate limiting y documentación Swagger.", tech: ["Node.js", "Express", "PostgreSQL"], category: "Backend", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800", github: "https://github.com/joseandresdev/proyecto3", demo: "https://proyecto3.com" }
  ],
  experience: [
    { type: "work", title: "Desarrollador Full Stack", company: "Empresa Actual", period: "2023 — Presente", desc: "Desarrollo de aplicaciones web con React y Node.js." },
    { type: "work", title: "Frontend Developer", company: "Empresa Anterior", period: "2021 — 2023", desc: "Construí interfaces con React, mejoré la performance en 40%." },
    { type: "edu", title: "Ingeniería en Sistemas", company: "Tu Universidad", period: "2017 — 2021", desc: "Graduado con honores." }
  ],
  testimonials: [
    { name: "Cliente Uno", role: "CTO @ Empresa X", text: "Trabajar con él fue un antes y un después. Entregó antes de tiempo y con calidad impecable.", rating: 5 },
    { name: "Cliente Dos", role: "Founder @ Startup Y", text: "Entendió el producto desde el primer día. Mejoramos la conversión en un 40%.", rating: 5 },
    { name: "Colega Tres", role: "Tech Lead @ Empresa Z", text: "Uno de los devs más sólidos con los que trabajé. Código limpio y buen ojo para UX.", rating: 5 }
  ],
  contact: {
    title: "Contacto",
    subtitle: "¿Tenés un proyecto en mente? ¡Hablemos!",
    heading: "Hablemos",
    description: "Estoy disponible para proyectos freelance, colaboraciones o simplemente para charlar sobre tech. Respondo en menos de 24hs."
  },
  footer: {
    tagline: "Hecho con",
    taglineEnd: "y mucho café",
    credit: "Soumyajit Behera",
    creditUrl: "https://github.com/soumyajit4419/Portfolio"
  },
  seo: {
    title: "José Andrés | Full Stack Developer",
    description: "Portafolio de José Andrés — Full Stack Developer especializado en React, Node.js.",
    siteUrl: "https://portafolito.vercel.app"
  }
}, null, 2);

// ═══════════════════════════════════════════════════════
// ContentContext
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
        if (obj[keys[i]] == null) obj[keys[i]] = {};
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const reset = () => { localStorage.removeItem(STORAGE_KEY); setContent(DEFAULTS); };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "content.json"; a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (text) => {
    try {
      const parsed = JSON.parse(text);
      setContent(deepMerge(DEFAULTS, parsed));
      return true;
    } catch { return false; }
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
// iconMap
// ═══════════════════════════════════════════════════════
files["src/utils/iconMap.jsx"] = `import * as Fa from "react-icons/fa";
import * as Si from "react-icons/si";

export function getIcon(name, fallback = "FaCode") {
  return Fa[name] || Si[name] || Fa[fallback] || Fa.FaCode;
}
`;

// ═══════════════════════════════════════════════════════
// AdminPanel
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
        <Field key={f.key} label={f.label} value={obj[f.key]}
          onChange={(v) => update(\`\${pathPrefix}.\${f.key}\`, v)}
          textarea={f.textarea} rows={f.rows} type={f.type} />
      ))}
    </div>
  );
}

function ArrayEditor({ array, pathPrefix, fields, itemLabel = "Item" }) {
  const { update } = useContent();
  const setItem = (idx, key, val) => update(pathPrefix, array.map((it, i) => i === idx ? { ...it, [key]: val } : it));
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
  const { content } = useContent();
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
          { key: "icon", label: "Icono" },
        ]} />
      </div>
    </>
  );

  if (section === "stats") return <ArrayEditor array={data} pathPrefix="stats" itemLabel="Stat" fields={[
    { key: "label", label: "Label" },
    { key: "value", label: "Valor", type: "number" },
    { key: "suffix", label: "Sufijo" },
    { key: "icon", label: "Icono" },
  ]} />;

  if (section === "skills" || section === "marquee") return <ArrayEditor array={data} pathPrefix={section} itemLabel="Tech" fields={[
    { key: "name", label: "Nombre" },
    { key: "icon", label: "Icono" },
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
    { key: "company", label: "Empresa" },
    { key: "period", label: "Período" },
    { key: "desc", label: "Descripción", textarea: true, rows: 2 },
  ]} />;

  if (section === "testimonials") return <ArrayEditor array={data} pathPrefix="testimonials" itemLabel="Testimonio" fields={[
    { key: "name", label: "Nombre" },
    { key: "role", label: "Rol / Empresa" },
    { key: "text", label: "Texto", textarea: true, rows: 3 },
    { key: "rating", label: "Rating", type: "number" },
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
    { key: "credit", label: "Crédito" },
    { key: "creditUrl", label: "Crédito URL" },
  ]} />;

  if (section === "seo") return <ObjEditor obj={data} pathPrefix="seo" fields={[
    { key: "title", label: "Título SEO" },
    { key: "description", label: "Descripción SEO", textarea: true, rows: 2 },
    { key: "siteUrl", label: "URL del sitio" },
  ]} />;

  return null;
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
      const ok = importJSON(ev.target.result);
      setMsg(ok ? "✓ Importado" : "✗ JSON inválido");
      setTimeout(() => setMsg(""), 2500);
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Panel Admin</h1>
            <p className="text-sm text-slate-400">Editá todo el contenido · Cambios en vivo</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm">Ver sitio</a>
            <button onClick={exportJSON} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm">⬇ Exportar</button>
            <label className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm cursor-pointer">
              ⬆ Importar
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={() => { if (confirm("¿Resetear todo?")) reset(); }} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm">↺ Reset</button>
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
              <p className="text-xs text-slate-500 mb-2">💡 Cambios en vivo en tu navegador. Para producción:</p>
              <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
                <li>Click <b>Exportar</b></li>
                <li>Reemplazá <code className="text-indigo-400">src/data/content.json</code></li>
                <li><code className="text-indigo-400">git add . && git commit -m "contenido" && git push</code></li>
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
// main.jsx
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
// App.jsx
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

// ═══════════════════════════════════════════════════════
// Hero migrado
// ═══════════════════════════════════════════════════════
files["src/components/Hero.jsx"] = `import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown, FaReact, FaNodeJs } from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import { ReactTyped } from "react-typed";
import { useContent } from "../context/ContentContext";
import { useLanguage } from "../i18n/LanguageContext";

const CODE_TEMPLATE = (name) => [
  { indent: 0, content: <><span className="text-purple-400">const</span> <span className="text-yellow-300">dev</span> = <span className="text-cyan-400">{"{"}</span></> },
  { indent: 1, content: <><span className="text-slate-400">nombre</span>: <span className="text-green-400">"{name}"</span>,</> },
  { indent: 1, content: <><span className="text-slate-400">rol</span>: <span className="text-green-400">"Full Stack Dev"</span>,</> },
  { indent: 1, content: <><span className="text-slate-400">stack</span>: [<span className="text-green-400">"React"</span>, <span className="text-green-400">"Node"</span>],</> },
  { indent: 1, content: <><span className="text-slate-400">disponible</span>: <span className="text-orange-400">true</span>,</> },
  { indent: 0, content: <><span className="text-cyan-400">{"}"}</span>;</> },
];

export default function Hero() {
  const { content } = useContent();
  const { lang } = useLanguage();
  const h = content.hero;
  const p = content.perfil;
  const greeting = lang === "en" ? h.greetingEn : h.greeting;
  const roles = lang === "en" ? h.rolesEn : h.roles;
  const bio = lang === "en" ? h.bioEn : p.bio;
  const projBtn = lang === "en" ? h.projectsBtnEn : h.projectsBtn;
  const contBtn = lang === "en" ? h.contactBtnEn : h.contactBtn;
  const code = CODE_TEMPLATE(p.nombre);

  return (
    <section id="home" className="min-h-screen flex items-center relative px-6 pt-24 pb-20 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:col-span-7 text-center lg:text-left">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-primary">{p.disponible ? "Disponible para proyectos" : "No disponible"}</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold mb-5 leading-[1.05]">
            <span className="block text-2xl md:text-3xl text-slate-500 dark:text-slate-400 font-medium mb-2">{greeting}</span>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent">{p.nombre}</span>
          </h1>

          <div className="text-xl md:text-2xl font-semibold text-slate-600 dark:text-slate-300 mb-6 h-8 flex items-center justify-center lg:justify-start">
            <span className="text-primary/60 font-mono mr-1">{"<"}</span>
            <ReactTyped strings={roles} typeSpeed={60} backSpeed={30} backDelay={1500} loop />
            <span className="text-primary/60 font-mono ml-1">{" />"}</span>
          </div>

          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">{bio}</p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <a href="#projects" className="btn-primary">{projBtn}</a>
            <a href="#contact" className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all">{contBtn}</a>
          </div>

          <div className="flex gap-5 justify-center lg:justify-start text-xl text-slate-500 dark:text-slate-400">
            <a href={\`https://github.com/\${p.github}\`} target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all"><FaGithub /></a>
            <a href={\`https://linkedin.com/in/\${p.linkedin}\`} target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all"><FaLinkedin /></a>
            <a href={\`mailto:\${p.email}\`} className="hover:text-primary hover:-translate-y-1 transition-all"><FaEnvelope /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="lg:col-span-5 relative hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-3xl opacity-25" />
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-4 -left-4 w-14 h-14 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"><FaReact className="text-2xl text-cyan-400" /></motion.div>
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-4 -right-4 w-14 h-14 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"><FaNodeJs className="text-2xl text-green-500" /></motion.div>
          <motion.div animate={{ y: [0, -8, 0], x: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/3 -right-6 w-11 h-11 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"><SiTypescript className="text-lg text-blue-500" /></motion.div>
          <motion.div animate={{ y: [0, 8, 0], x: [0, -6, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-1/3 -left-5 w-11 h-11 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"><SiTailwindcss className="text-lg text-cyan-400" /></motion.div>

          <div className="relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-dark-border bg-dark-bg/50">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-slate-500 font-mono">developer.js</span>
            </div>
            <div className="p-5 font-mono text-sm leading-relaxed text-slate-300">
              {code.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} style={{ paddingLeft: line.indent * 20 + "px" }}>{line.content}</motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a href="#about" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl text-primary"><FaArrowDown /></motion.a>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// About migrado
// ═══════════════════════════════════════════════════════
files["src/components/About.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function About() {
  const { content } = useContent();
  const a = content.about;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">{a.title}</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">{a.subtitle}</motion.p>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="space-y-4">
          {a.paragraphs.map((t, i) => <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed">{t}</p>)}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-20" />
          <div className="relative bg-light-card dark:bg-dark-card rounded-2xl p-8 border border-light-border dark:border-dark-border">
            <div className="font-mono text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <p><span className="text-primary">const</span> dev = {"{"}</p>
              <p className="pl-4">nombre: <span className="text-accent">"{p.nombreCompleto}"</span>,</p>
              <p className="pl-4">rol: <span className="text-accent">"{p.rol}"</span>,</p>
              <p className="pl-4">ubicación: <span className="text-accent">"{p.ubicacion}"</span>,</p>
              <p className="pl-4">disponible: <span className="text-green-500">{String(p.disponible)}</span>,</p>
              <p>{"}"};</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {a.highlights.map((h, i) => {
          const Icon = getIcon(h.icon);
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }} className="group p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"><Icon className="text-primary text-xl" /></div>
              <h3 className="font-semibold mb-2">{h.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{h.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Stats migrado
// ═══════════════════════════════════════════════════════
files["src/components/Stats.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(current);
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-container pt-0">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {content.stats.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }} className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-center hover:border-primary transition-colors">
              <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3"><Icon className="text-primary text-xl" /></div>
              <p className="text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"><Counter target={s.value} suffix={s.suffix} /></p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{s.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Skills migrado
// ═══════════════════════════════════════════════════════
files["src/components/Skills.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function Skills() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">Skills</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">Tecnologías con las que trabajo día a día</motion.p>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
        {content.skills.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.4, delay: 0.3 + i * 0.04 }} className="group aspect-square flex flex-col items-center justify-center rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1">
              <Icon className="text-4xl mb-2 transition-transform duration-300 group-hover:scale-110" style={{ color: s.color }} />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{s.name}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Marquee migrado
// ═══════════════════════════════════════════════════════
files["src/components/Marquee.jsx"] = `import { motion } from "framer-motion";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function Marquee() {
  const { content } = useContent();
  const doubled = [...content.marquee, ...content.marquee];
  return (
    <section className="py-10 my-4 overflow-hidden border-y border-light-border dark:border-dark-border bg-light-card/50 dark:bg-dark-card/50">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <motion.div className="flex gap-12 w-max" animate={{ x: [0, "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          {doubled.map((t, i) => {
            const Icon = getIcon(t.icon);
            return (
              <div key={i} className="flex items-center gap-3 shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                <Icon className="text-3xl" style={{ color: t.color }} />
                <span className="text-base font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">{t.name}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Projects migrado
// ═══════════════════════════════════════════════════════
files["src/components/Projects.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Projects() {
  const { content } = useContent();
  const PROJECTS = content.projects;
  const CATEGORIES = ["Todos", ...new Set(PROJECTS.map((p) => p.category))];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("Todos");
  const filtered = filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">Proyectos</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">Algunos trabajos que me enorgullecen</motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.25 }} className="flex flex-wrap justify-center gap-3 mb-12">
        {CATEGORIES.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={\`px-5 py-2 rounded-full text-sm font-medium transition-all \${filter === c ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30" : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary"}\`}>{c}</button>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {filtered.map((p, i) => (
          <motion.article key={i} layout initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }} className="group rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
            <div className="relative overflow-hidden aspect-video">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-3">
                <a href={p.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors"><FaGithub /></a>
                <a href={p.demo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors"><FaExternalLinkAlt /></a>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">{t}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Experience migrado
// ═══════════════════════════════════════════════════════
files["src/components/Experience.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Experience() {
  const { content } = useContent();
  const TIMELINE = content.experience;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">Experiencia</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">Mi trayectoria profesional y académica</motion.p>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
        {TIMELINE.map((item, i) => {
          const Icon = item.type === "work" ? FaBriefcase : FaGraduationCap;
          const isLeft = i % 2 === 0;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }} className={\`relative flex mb-12 md:mb-16 \${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row\`}>
              <div className={\`w-full md:w-1/2 \${isLeft ? "md:pr-12 pl-16 md:pl-0" : "md:pl-12 pl-16"}\`}>
                <div className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors">
                  <span className="text-xs font-semibold text-primary mb-1 block">{item.period}</span>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30"><Icon /></div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Testimonials migrado
// ═══════════════════════════════════════════════════════
files["src/components/Testimonials.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Testimonials() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  if (!content.testimonials?.length) return null;

  return (
    <section id="testimonials" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">Testimonios</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">Lo que dicen quienes trabajaron conmigo</motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        {content.testimonials.map((tm, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }} className="relative p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1">
            <FaQuoteLeft className="text-primary/30 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{tm.text}</p>
            <div className="flex items-center gap-1 mb-3">{Array.from({ length: tm.rating }).map((_, k) => <FaStar key={k} className="text-yellow-400 text-sm" />)}</div>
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
// Contact migrado
// ═══════════════════════════════════════════════════════
files["src/components/Contact.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

const EMAILJS = {
  SERVICE_ID: "TU_SERVICE_ID",
  TEMPLATE_ID: "TU_TEMPLATE_ID",
  PUBLIC_KEY: "TU_PUBLIC_KEY",
};

export default function Contact() {
  const { content } = useContent();
  const c = content.contact;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs.send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_ID, form, EMAILJS.PUBLIC_KEY)
      .then(() => { setStatus("success"); setForm({ from_name: "", from_email: "", message: "" }); setTimeout(() => setStatus("idle"), 4000); })
      .catch(() => { setStatus("error"); setTimeout(() => setStatus("idle"), 4000); });
  };

  return (
    <section id="contact" ref={ref} className="section-container">
      <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-title text-center">{c.title}</motion.h2>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }} className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16">{c.subtitle}</motion.p>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
          <h3 className="text-2xl font-bold mb-4">{c.heading}</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8">{c.description}</p>
          <div className="space-y-4">
            <a href={\`mailto:\${p.email}\`} className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"><FaEnvelope /></div>
              <div><p className="text-xs text-slate-500">Email</p><p className="text-sm font-medium">{p.email}</p></div>
            </a>
            <a href={\`https://github.com/\${p.github}\`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"><FaGithub /></div>
              <div><p className="text-xs text-slate-500">GitHub</p><p className="text-sm font-medium">Ver repositorios</p></div>
            </a>
            <a href={\`https://linkedin.com/in/\${p.linkedin}\`} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors"><FaLinkedin /></div>
              <div><p className="text-xs text-slate-500">LinkedIn</p><p className="text-sm font-medium">Conectemos</p></div>
            </a>
          </div>
        </motion.div>

        <motion.form initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="from_name" placeholder="Tu nombre" value={form.from_name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none transition-all" />
          <input type="email" name="from_email" placeholder="Tu email" value={form.from_email} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none transition-all" />
          <textarea name="message" placeholder="Tu mensaje" rows={5} value={form.message} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none transition-all resize-none" />
          <button type="submit" disabled={status === "sending"} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
            <FaPaperPlane />{status === "sending" ? "Enviando..." : "Enviar mensaje"}
          </button>
          {status === "success" && <p className="text-green-500 text-sm text-center">¡Mensaje enviado! Gracias 🙌</p>}
          {status === "error" && <p className="text-red-500 text-sm text-center">Error al enviar. Escribime por email directo.</p>}
        </motion.form>
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Footer migrado
// ═══════════════════════════════════════════════════════
files["src/components/Footer.jsx"] = `import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Footer() {
  const { content } = useContent();
  const f = content.footer;
  const p = content.perfil;

  return (
    <footer className="border-t border-light-border dark:border-dark-border py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-lg">{p.nombreCompleto}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">© {new Date().getFullYear()} — {f.tagline} <FaHeart className="inline text-red-500 mx-1" /> {f.taglineEnd}</p>
          </div>
          <div className="flex gap-4 text-xl text-slate-600 dark:text-slate-400">
            <a href={\`https://github.com/\${p.github}\`} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaGithub /></a>
            <a href={\`https://linkedin.com/in/\${p.linkedin}\`} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaLinkedin /></a>
            <a href={\`mailto:\${p.email}\`} className="hover:text-primary transition-colors"><FaEnvelope /></a>
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 dark:text-slate-500 mt-8">
          Inspirado en el trabajo original de <a href={f.creditUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">{f.credit}</a>
        </p>
      </div>
    </footer>
  );
}
`;

// ═══════════════════════════════════════════════════════
// Preloader migrado
// ═══════════════════════════════════════════════════════
files["src/components/Preloader.jsx"] = `import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContent } from "../context/ContentContext";

export default function Preloader() {
  const { content } = useContent();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); setTimeout(() => setLoading(false), 350); return 100; }
        return p + Math.random() * 18;
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-dark-bg">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="text-5xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8">{content.perfil.nombre}.</motion.div>
          <div className="w-64 h-1 rounded-full bg-dark-border overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: \`\${Math.min(progress, 100)}%\` }} transition={{ duration: 0.2 }} />
          </div>
          <p className="text-sm text-slate-500 mt-4 font-mono">{Math.min(Math.round(progress), 100)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
`;

// ═══════════════════════════════════════════════════════
// WRITE LOOP — la parte que faltaba en el script anterior
// ═══════════════════════════════════════════════════════
for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 10 COMPLETA (real esta vez)\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("Y abrí:");
console.log("  http://localhost:3000          → sitio normal");
console.log("  http://localhost:3000/#admin   → panel admin");