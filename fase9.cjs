// fase9.cjs — UI/UX Polish: ScrollProgress + Hero split + SectionHeading + global polish
const fs = require("fs");
const path = require("path");

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);
const warn = (m) => console.log(`\x1b[33m  ⚠ ${m}\x1b[0m`);

// ─── Preservar el HERO constant existente ───────────
let heroConstant = `const HERO = {
  name: "Tu Nombre",
  github: "https://github.com/tuuser",
  linkedin: "https://linkedin.com/in/tuuser",
  email: "tu@email.com",
};`;
if (fs.existsSync("src/components/Hero.jsx")) {
  const content = fs.readFileSync("src/components/Hero.jsx", "utf8");
  const match = content.match(/const HERO = \{[\s\S]*?\n\};/m);
  if (match) {
    heroConstant = match[0];
    warn("Preservado HERO constant del archivo existente");
  }
}

const files = {};

// ─── ScrollProgress ───────────────────────────────────
files["src/components/ScrollProgress.jsx"] = `import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary origin-left z-[100]"
    />
  );
}
`;

// ─── SectionHeading reusable ──────────────────────────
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
          <span className="text-primary font-mono text-sm">{number}</span>
          <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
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
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
`;

// ─── Hero rediseñado ──────────────────────────────────
const heroTemplate = `import { motion } from "framer-motion";
import {
  FaGithub, FaLinkedin, FaEnvelope, FaArrowDown,
  FaReact, FaNodeJs,
} from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import { ReactTyped } from "react-typed";
import { useLanguage } from "../i18n/LanguageContext";

__HERO_CONSTANT__

const CODE_LINES = [
  { indent: 0, content: <><span className="text-purple-400">const</span> <span className="text-yellow-300">dev</span> = <span className="text-cyan-400">{"{"}</span></> },
  { indent: 1, content: <><span className="text-slate-400">nombre</span>: <span className="text-green-400">"__NAME__"</span>,</> },
  { indent: 1, content: <><span className="text-slate-400">rol</span>: <span className="text-green-400">"Full Stack Dev"</span>,</> },
  { indent: 1, content: <><span className="text-slate-400">stack</span>: [<span className="text-green-400">"React"</span>, <span className="text-green-400">"Node"</span>],</> },
  { indent: 1, content: <><span className="text-slate-400">disponible</span>: <span className="text-orange-400">true</span>,</> },
  { indent: 0, content: <><span className="text-cyan-400">{"}"}</span>;</> },
];

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative px-6 pt-24 pb-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-primary">
              Disponible para proyectos
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold mb-5 leading-[1.05]">
            <span className="block text-2xl md:text-3xl text-slate-500 dark:text-slate-400 font-medium mb-2">
              {t("hero.greeting")}
            </span>
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent">
              {HERO.name}
            </span>
          </h1>

          <div className="text-xl md:text-2xl font-semibold text-slate-600 dark:text-slate-300 mb-6 h-8 flex items-center justify-center lg:justify-start">
            <span className="text-primary/60 font-mono mr-1">{"<"}</span>
            <ReactTyped
              strings={t("hero.roles")}
              typeSpeed={60}
              backSpeed={30}
              backDelay={1500}
              loop
            />
            <span className="text-primary/60 font-mono ml-1">{" />"}</span>
          </div>

          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0">
            {t("hero.bio")}
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <a href="#projects" className="btn-primary">
              {t("hero.projectsBtn")}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all"
            >
              {t("hero.contactBtn")}
            </a>
          </div>

          <div className="flex gap-5 justify-center lg:justify-start text-xl text-slate-500 dark:text-slate-400">
            <a
              href={HERO.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:-translate-y-1 transition-all"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={HERO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary hover:-translate-y-1 transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={\`mailto:\${HERO.email}\`}
              className="hover:text-primary hover:-translate-y-1 transition-all"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>

        {/* RIGHT — code window */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-3xl opacity-25" />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -left-4 w-14 h-14 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"
          >
            <FaReact className="text-2xl text-cyan-400" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -right-4 w-14 h-14 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"
          >
            <FaNodeJs className="text-2xl text-green-500" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0], x: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 -right-6 w-11 h-11 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"
          >
            <SiTypescript className="text-lg text-blue-500" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0], x: [0, -6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/3 -left-5 w-11 h-11 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center shadow-xl z-10"
          >
            <SiTailwindcss className="text-lg text-cyan-400" />
          </motion.div>

          <div className="relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-dark-border bg-dark-bg/50">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-slate-500 font-mono">developer.js</span>
            </div>
            <div className="p-5 font-mono text-sm leading-relaxed text-slate-300">
              {CODE_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  style={{ paddingLeft: line.indent * 20 + "px" }}
                >
                  {line.content}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-2xl text-primary"
        aria-label="Bajar"
      >
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
`;

// Reemplazar constantes en el template
let heroContent = heroTemplate.replace("__HERO_CONSTANT__", heroConstant);

// Extraer el nombre para el code window
const nameMatch = heroConstant.match(/name:\s*["']([^"']+)["']/);
const userName = nameMatch ? nameMatch[1] : "Tu Nombre";
heroContent = heroContent.replace("__NAME__", userName);

files["src/components/Hero.jsx"] = heroContent;

// ─── index.css polished ──────────────────────────────
files["src/index.css"] = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { font-family: "Inter", system-ui, sans-serif; }

  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(to bottom, #6366f1, #8b5cf6);
    border-radius: 5px;
    border: 2px solid transparent;
    background-clip: padding-box;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(to bottom, #4f46e5, #7c3aed);
    background-clip: padding-box;
  }

  ::selection {
    background: #6366f1;
    color: white;
  }

  *:focus-visible {
    outline: 2px solid #6366f1;
    outline-offset: 3px;
    border-radius: 4px;
  }
}

@layer components {
  .section-title {
    @apply text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent;
  }
  .section-container {
    @apply max-w-6xl mx-auto px-6 py-20 md:py-28;
  }
  .btn-primary {
    @apply px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-medium
           hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5
           active:translate-y-0;
  }
  .glass-card {
    @apply bg-light-card/70 dark:bg-dark-card/70 backdrop-blur-xl
           border border-light-border/60 dark:border-dark-border/60;
  }
  .card-hover {
    @apply transition-all duration-300 hover:-translate-y-1
           hover:shadow-2xl hover:shadow-primary/10;
  }
}

@layer utilities {
  .text-balance { text-wrap: balance; }
}
`;

// ─── App.jsx ─────────────────────────────────────────
files["src/App.jsx"] = `import Preloader from "./components/Preloader";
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

export default function App() {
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

// ─── Escribir ────────────────────────────────────────
for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 9 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");