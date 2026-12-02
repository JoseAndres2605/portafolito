// ============================================================
// personalizar.cjs — Inyecta tu info real en TODOS los archivos
// 1. Editá el objeto PERFIL de abajo
// 2. Corré: node personalizar.cjs
// 3. Corré: npm run dev
// ============================================================
const fs = require("fs");
const path = require("path");

// ╔══════════════════════════════════════════════════════╗
// ║  👇👇👇  EDITÁ ACÁ CON TU INFO REAL  👇👇👇         ║
// ╚══════════════════════════════════════════════════════╝
const PERFIL = {
  nombre: "José Andrés",
  nombreCompleto: "José Andrés Pérez",
  rol: "Full Stack Developer",
  bio: "Construyo aplicaciones web modernas, rápidas y con buena UX. Apasionado por React, Node.js y el diseño limpio.",
  bioLarga: [
    "Soy desarrollador full stack apasionado por crear experiencias web que se sientan rápidas y naturales. Me gusta resolver problemas reales con código limpio y buen diseño.",
    "Cuando no estoy programando, estoy aprendiendo nuevas tecnologías, contribuyendo a open source o experimentando con side projects.",
  ],
  ubicacion: "Colombia",
  disponible: true,

  github: "joseandresdev",          // solo el usuario, sin URL
  linkedin: "joseandresdev",        // solo el handle
  email: "tu@email.com",
  sitio: "https://tu-proyecto.vercel.app",  // lo actualizás después del deploy

  aniosExperiencia: 3,
  proyectosCount: 25,
  clientesCount: 15,
  cafesCount: 999,

  rolesHero: [
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Developer",
    "Problem Solver",
  ],

  skills: [
    { name: "React",      icon: "FaReact",      color: "#61DAFB" },
    { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
    { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
    { name: "Node.js",    icon: "FaNodeJs",     color: "#339933" },
    { name: "Express",    icon: "SiExpress",    color: "#000000" },
    { name: "MongoDB",    icon: "SiMongodb",    color: "#47A248" },
    { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
    { name: "Tailwind",   icon: "SiTailwindcss",color: "#06B6D4" },
    { name: "HTML5",      icon: "FaHtml5",      color: "#E34F26" },
    { name: "CSS3",       icon: "FaCss3Alt",    color: "#1572B6" },
    { name: "Python",     icon: "FaPython",     color: "#3776AB" },
    { name: "Git",        icon: "FaGitAlt",     color: "#F05032" },
    { name: "Docker",     icon: "FaDocker",     color: "#2496ED" },
    { name: "AWS",        icon: "FaAws",        color: "#FF9900" },
  ],

  proyectos: [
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
    {
      title: "Proyecto Cuatro",
      desc: "E-commerce completo con carrito, pasarela de pago y panel de admin.",
      tech: ["React", "Stripe", "Firebase"],
      category: "Full Stack",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
      github: "https://github.com/joseandresdev/proyecto4",
      demo: "https://proyecto4.com",
    },
  ],

  timeline: [
    {
      type: "work",
      title: "Desarrollador Full Stack",
      company: "Empresa Actual",
      period: "2023 — Presente",
      desc: "Desarrollo de aplicaciones web con React y Node.js. Lideré la migración a microfrontends.",
    },
    {
      type: "work",
      title: "Frontend Developer",
      company: "Empresa Anterior",
      period: "2021 — 2023",
      desc: "Construí interfaces con React, mejoré la performance en 40% y reduje el bundle size.",
    },
    {
      type: "edu",
      title: "Ingeniería en Sistemas",
      company: "Tu Universidad",
      period: "2017 — 2021",
      desc: "Graduado con honores. Tesis sobre arquitecturas serverless.",
    },
  ],

  testimonios: [
    {
      name: "Cliente Uno",
      role: "CTO @ Empresa X",
      text: "Trabajar con él fue un antes y un después. Entregó antes de tiempo, con calidad impecable y comunicación clara.",
      rating: 5,
    },
    {
      name: "Cliente Dos",
      role: "Founder @ Startup Y",
      text: "Entendió el producto desde el primer día. Rediseñó nuestra plataforma y mejoramos la conversión en un 40%.",
      rating: 5,
    },
    {
      name: "Colega Tres",
      role: "Tech Lead @ Empresa Z",
      text: "Uno de los devs más sólidos con los que trabajé. Código limpio, buen ojo para UX y siempre dispuesto a ayudar.",
      rating: 5,
    },
  ],
};
// ╔══════════════════════════════════════════════════════╗
// ║  ⬆⬆⬆  FIN DE LO QUE TENÉS QUE EDITAR  ⬆⬆⬆          ║
// ╚══════════════════════════════════════════════════════╝

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);
const warn = (m) => console.log(`\x1b[33m  ⚠ ${m}\x1b[0m`);

if (PERFIL.github === "joseandresdev" && PERFIL.email === "tu@email.com") {
  warn("Parece que no editaste PERFIL. Revisá antes de correrlo, o quedará todo con datos de ejemplo.");
  warn("Presioná Ctrl+C para cancelar, o esperá 5s para continuar con placeholders...");
  const t = Date.now();
  while (Date.now() - t < 5000) {} // pausa simple de 5s
}

const files = {};

// ─── Navbar ───────────────────────────────────────────
files["src/components/Navbar.jsx"] = `import { useState, useEffect } from "react";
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
          ${PERFIL.nombre}.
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
`;

// ─── Hero ─────────────────────────────────────────────
files["src/components/Hero.jsx"] = `import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Typed from "react-typed";
import { useLanguage } from "../i18n/LanguageContext";

const HERO = {
  name: "${PERFIL.nombre}",
  github: "https://github.com/${PERFIL.github}",
  linkedin: "https://linkedin.com/in/${PERFIL.linkedin}",
  email: "${PERFIL.email}",
};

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
`;

// ─── About ────────────────────────────────────────────
files["src/components/About.jsx"] = `import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaCode, FaRocket, FaLightbulb } from "react-icons/fa";

const ABOUT = {
  title: "Sobre mí",
  paragraphs: ${JSON.stringify(PERFIL.bioLarga)},
  highlights: [
    { icon: FaCode, title: "Código limpio", desc: "Escribo código mantenible, testeable y escalable." },
    { icon: FaRocket, title: "Performance", desc: "Optimizo cada milisegundo para una UX fluida." },
    { icon: FaLightbulb, title: "Producto", desc: "Pienso en el usuario final, no solo en la feature." },
  ],
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        {ABOUT.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Un poco sobre quién soy y cómo trabajo
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {p}
            </p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-20" />
          <div className="relative bg-light-card dark:bg-dark-card rounded-2xl p-8 border border-light-border dark:border-dark-border">
            <div className="font-mono text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <p><span className="text-primary">const</span> dev = {"{"}</p>
              <p className="pl-4">nombre: <span className="text-accent">"${PERFIL.nombreCompleto}"</span>,</p>
              <p className="pl-4">rol: <span className="text-accent">"${PERFIL.rol}"</span>,</p>
              <p className="pl-4">ubicación: <span className="text-accent">"${PERFIL.ubicacion}"</span>,</p>
              <p className="pl-4">disponible: <span className="text-green-500">${PERFIL.disponible}</span>,</p>
              <p>{"}"};</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {ABOUT.highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="group p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="text-primary text-xl" />
              </div>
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

// ─── Skills ───────────────────────────────────────────
const skillsImports = [...new Set(PERFIL.skills.map(s => s.icon))];
const faIcons = skillsImports.filter(i => i.startsWith("Fa"));
const siIcons = skillsImports.filter(i => i.startsWith("Si"));
let importsStr = "";
if (faIcons.length) importsStr += `import { ${faIcons.join(", ")} } from "react-icons/fa";\n`;
if (siIcons.length) importsStr += `import { ${siIcons.join(", ")} } from "react-icons/si";\n`;

const skillsArray = PERFIL.skills
  .map(s => `  { name: "${s.name}", icon: ${s.icon}, color: "${s.color}" },`)
  .join("\n");

files["src/components/Skills.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
${importsStr}
const SKILLS = [
${skillsArray}
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Skills
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Tecnologías con las que trabajo día a día
      </motion.p>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
        {SKILLS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.04 }}
              className="group aspect-square flex flex-col items-center justify-center rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
            >
              <Icon
                className="text-4xl mb-2 transition-transform duration-300 group-hover:scale-110"
                style={{ color: s.color }}
              />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {s.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ─── Projects ─────────────────────────────────────────
const cats = ["Todos", ...new Set(PERFIL.proyectos.map(p => p.category))];
const projArray = PERFIL.proyectos.map(p => `  {
    title: "${p.title}",
    desc: "${p.desc.replace(/"/g, '\\"')}",
    tech: ${JSON.stringify(p.tech)},
    category: "${p.category}",
    image: "${p.image}",
    github: "${p.github}",
    demo: "${p.demo}",
  },`).join("\n");

files["src/components/Projects.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const PROJECTS = [
${projArray}
];

const CATEGORIES = ${JSON.stringify(cats)};

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("Todos");

  const filtered = filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Proyectos
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
      >
        Algunos trabajos que me enorgullecen
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={\`px-5 py-2 rounded-full text-sm font-medium transition-all \${
              filter === c
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary"
            }\`}
          >
            {c}
          </button>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {filtered.map((p, i) => (
          <motion.article
            key={p.title}
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            className="group rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="relative overflow-hidden aspect-video">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-3">
                <a href={p.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href={p.demo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors" aria-label="Demo">
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
`;

// ─── GitHubProjects ──────────────────────────────────
files["src/components/GitHubProjects.jsx"] = `import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";

const GITHUB_USER = "${PERFIL.github}";
const MAX_REPOS = 6;

const LANG_COLORS = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#1572B6",
  Java: "#007396",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Ruby: "#CC342D",
  PHP: "#777BB4",
  "C#": "#239120",
  "C++": "#00599C",
  C: "#A8B9CC",
  Shell: "#89E051",
  Vue: "#41B883",
  Svelte: "#FF3E00",
};

export default function GitHubProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = import.meta.env.VITE_GITHUB_TOKEN;
    const headers = token ? { Authorization: \`Bearer \${token}\` } : {};

    fetch(
      \`https://api.github.com/users/\${GITHUB_USER}/repos?sort=updated&per_page=100\`,
      { headers }
    )
      .then((r) => {
        if (!r.ok) throw new Error(\`GitHub API error \${r.status}\`);
        return r.json();
      })
      .then((data) => {
        const sorted = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, MAX_REPOS);
        setRepos(sorted);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  return (
    <section id="github" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Repos de GitHub
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Lo último y más popular que tengo público en GitHub
      </motion.p>

      {loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: MAX_REPOS }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center text-slate-500 dark:text-slate-400 p-8 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <p className="mb-2">No se pudieron cargar los repos.</p>
          <p className="text-xs">({error})</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="group flex flex-col h-full p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-start justify-between mb-3">
                <FaGithub className="text-2xl text-slate-500 group-hover:text-primary transition-colors" />
                <FaExternalLinkAlt className="text-xs text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold mb-2 truncate group-hover:text-primary transition-colors">
                {repo.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 flex-grow">
                {repo.description || "Sin descripción"}
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ background: LANG_COLORS[repo.language] || "#888" }} />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><FaStar /> {repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><FaCodeBranch /> {repo.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </section>
  );
}
`;

// ─── Experience ──────────────────────────────────────
const timelineArr = PERFIL.timeline.map(t => `  {
    type: "${t.type}",
    title: "${t.title}",
    company: "${t.company}",
    period: "${t.period}",
    desc: "${t.desc.replace(/"/g, '\\"')}",
  },`).join("\n");

files["src/components/Experience.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const TIMELINE = [
${timelineArr}
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Experiencia
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Mi trayectoria profesional y académica
      </motion.p>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

        {TIMELINE.map((item, i) => {
          const Icon = item.type === "work" ? FaBriefcase : FaGraduationCap;
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className={\`relative flex mb-12 md:mb-16 \${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row\`}
            >
              <div className={\`w-full md:w-1/2 \${isLeft ? "md:pr-12 pl-16 md:pl-0" : "md:pl-12 pl-16"}\`}>
                <div className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors">
                  <span className="text-xs font-semibold text-primary mb-1 block">{item.period}</span>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>

              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30">
                  <Icon />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ─── Contact ─────────────────────────────────────────
files["src/components/Contact.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from "react-icons/fa";

const CONTACT_INFO = {
  email: "${PERFIL.email}",
  github: "https://github.com/${PERFIL.github}",
  linkedin: "https://linkedin.com/in/${PERFIL.linkedin}",
};

const EMAILJS = {
  SERVICE_ID: "TU_SERVICE_ID",
  TEMPLATE_ID: "TU_TEMPLATE_ID",
  PUBLIC_KEY: "TU_PUBLIC_KEY",
};

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_ID, form, EMAILJS.PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        setForm({ from_name: "", from_email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      })
      .catch(() => {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      });
  };

  return (
    <section id="contact" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Contacto
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        ¿Tenés un proyecto en mente? ¡Hablemos!
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-4">Hablemos</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Estoy disponible para proyectos freelance, colaboraciones o simplemente para charlar sobre tech. Respondo en menos de 24hs.
          </p>

          <div className="space-y-4">
            <a href={\`mailto:\${CONTACT_INFO.email}\`} className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-medium">{CONTACT_INFO.email}</p>
              </div>
            </a>

            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaGithub />
              </div>
              <div>
                <p className="text-xs text-slate-500">GitHub</p>
                <p className="text-sm font-medium">Ver repositorios</p>
              </div>
            </a>

            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaLinkedin />
              </div>
              <div>
                <p className="text-xs text-slate-500">LinkedIn</p>
                <p className="text-sm font-medium">Conectemos</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            name="from_name"
            placeholder="Tu nombre"
            value={form.from_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <input
            type="email"
            name="from_email"
            placeholder="Tu email"
            value={form.from_email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <textarea
            name="message"
            placeholder="Tu mensaje"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
          <button type="submit" disabled={status === "sending"} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
            <FaPaperPlane />
            {status === "sending" ? "Enviando..." : "Enviar mensaje"}
          </button>

          {status === "success" && <p className="text-green-500 text-sm text-center">¡Mensaje enviado! Gracias 🙌</p>}
          {status === "error" && <p className="text-red-500 text-sm text-center">Error al enviar. Escribime por email directo.</p>}
        </motion.form>
      </div>
    </section>
  );
}
`;

// ─── Footer ──────────────────────────────────────────
files["src/components/Footer.jsx"] = `import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

const FOOTER = {
  name: "${PERFIL.nombreCompleto}",
  github: "https://github.com/${PERFIL.github}",
  linkedin: "https://linkedin.com/in/${PERFIL.linkedin}",
  email: "${PERFIL.email}",
  credit: "https://github.com/soumyajit4419/Portfolio",
};

export default function Footer() {
  return (
    <footer className="border-t border-light-border dark:border-dark-border py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-lg">
              {FOOTER.name}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              © {new Date().getFullYear()} — Hecho con <FaHeart className="inline text-red-500 mx-1" /> y mucho café
            </p>
          </div>

          <div className="flex gap-4 text-xl text-slate-600 dark:text-slate-400">
            <a href={FOOTER.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub"><FaGithub /></a>
            <a href={FOOTER.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={\`mailto:\${FOOTER.email}\`} className="hover:text-primary transition-colors" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-500 mt-8">
          Inspirado en el trabajo original de{" "}
          <a href={FOOTER.credit} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            Soumyajit Behera
          </a>
        </p>
      </div>
    </footer>
  );
}
`;

// ─── Stats ───────────────────────────────────────────
files["src/components/Stats.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FaCode, FaProjectDiagram, FaUsers, FaCoffee } from "react-icons/fa";

const STATS = [
  { icon: FaCode, value: ${PERFIL.aniosExperiencia}, suffix: "+", label: "Años de experiencia" },
  { icon: FaProjectDiagram, value: ${PERFIL.proyectosCount}, suffix: "+", label: "Proyectos completados" },
  { icon: FaUsers, value: ${PERFIL.clientesCount}, suffix: "+", label: "Clientes felices" },
  { icon: FaCoffee, value: ${PERFIL.cafesCount}, suffix: "+", label: "Cafés tomados" },
];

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
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-container pt-0">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-center hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Icon className="text-primary text-xl" />
              </div>
              <p className="text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                <Counter target={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{s.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ─── Testimonials ────────────────────────────────────
const testArr = PERFIL.testimonios.map(t => `  {
    name: "${t.name}",
    role: "${t.role}",
    text: "${t.text.replace(/"/g, '\\"')}",
    rating: ${t.rating},
  },`).join("\n");

files["src/components/Testimonials.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TESTIMONIALS = [
${testArr}
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Testimonios
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Lo que dicen quienes trabajaron conmigo
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((tm, i) => (
          <motion.div
            key={tm.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="relative p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <FaQuoteLeft className="text-primary/30 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{tm.text}</p>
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

// ─── Translations ────────────────────────────────────
files["src/i18n/translations.js"] = `export const translations = {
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
      roles: ${JSON.stringify(PERFIL.rolesHero)},
      bio: "${PERFIL.bio.replace(/"/g, '\\"')}",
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
      roles: ${JSON.stringify(PERFIL.rolesHero.map(r => r
        .replace("Desarrollador Full Stack", "Full Stack Developer")
        .replace("Frontend Engineer", "Frontend Engineer")
        .replace("Backend Developer", "Backend Developer")
        .replace("Problem Solver", "Problem Solver")))},
      bio: "I build modern, fast web apps with great UX. Passionate about React, Node.js and clean design.",
      projectsBtn: "See projects",
      contactBtn: "Contact me",
    },
  },
};
`;

// ─── index.html (SEO) ────────────────────────────────
files["index.html"] = `<!DOCTYPE html>
<html lang="es" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#6366f1" />

    <title>${PERFIL.nombreCompleto} | ${PERFIL.rol}</title>
    <meta name="description" content="Portafolio de ${PERFIL.nombreCompleto} — ${PERFIL.rol} especializado en React, Node.js y experiencias web modernas." />
    <meta name="author" content="${PERFIL.nombreCompleto}" />
    <meta name="keywords" content="desarrollador, full stack, react, node, portafolio, ${PERFIL.nombre}" />
    <link rel="canonical" href="${PERFIL.sitio}" />

    <meta property="og:type" content="website" />
    <meta property="og:url" content="${PERFIL.sitio}" />
    <meta property="og:title" content="${PERFIL.nombreCompleto} | ${PERFIL.rol}" />
    <meta property="og:description" content="Mirá mis proyectos, skills y contactame." />
    <meta property="og:image" content="${PERFIL.sitio}/preview.png" />
    <meta property="og:locale" content="es_ES" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${PERFIL.nombreCompleto} | ${PERFIL.rol}" />
    <meta name="twitter:description" content="Mirá mis proyectos, skills y contactame." />
    <meta name="twitter:image" content="${PERFIL.sitio}/preview.png" />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-light-bg dark:bg-dark-bg text-slate-800 dark:text-slate-100 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;

// ─── robots.txt + sitemap.xml ────────────────────────
files["public/robots.txt"] = `User-agent: *
Allow: /

Sitemap: ${PERFIL.sitio}/sitemap.xml
`;

files["public/sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${PERFIL.sitio}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

// ─── Preloader (nombre marca) ────────────────────────
files["src/components/Preloader.jsx"] = `import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND = "${PERFIL.nombre}.";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 350);
          return 100;
        }
        return p + Math.random() * 18;
      });
    }, 90);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-dark-bg"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-8"
          >
            {BRAND}
          </motion.div>
          <div className="w-64 h-1 rounded-full bg-dark-border overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent"
              style={{ width: \`\${Math.min(progress, 100)}%\` }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <p className="text-sm text-slate-500 mt-4 font-mono">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
`;

// ─── Escribir todo ───────────────────────────────────
for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 7 COMPLETA — Todo personalizado\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");
console.log("");
console.log("\x1b[33mRecordá editar:\x1b[0m");
console.log("  • Contact.jsx → credenciales EmailJS (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY)");
console.log("  • .env → VITE_GITHUB_TOKEN si querés más rate limit en la API de GitHub");