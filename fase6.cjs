// fase6.cjs — Stats + Marquee + Testimonials
const fs = require("fs");
const path = require("path");

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {
  "src/components/Stats.jsx": `import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FaCode, FaProjectDiagram, FaUsers, FaCoffee } from "react-icons/fa";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ TUS NÚMEROS
// ═══════════════════════════════════════════════════════
const STATS = [
  { icon: FaCode, value: 3, suffix: "+", label: "Años de experiencia" },
  { icon: FaProjectDiagram, value: 25, suffix: "+", label: "Proyectos completados" },
  { icon: FaUsers, value: 15, suffix: "+", label: "Clientes felices" },
  { icon: FaCoffee, value: 999, suffix: "+", label: "Cafés tomados" },
];
// ═══════════════════════════════════════════════════════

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

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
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
`,

  "src/components/Marquee.jsx": `import { motion } from "framer-motion";
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGitAlt, FaHtml5, FaCss3Alt,
} from "react-icons/fa";
import {
  SiTailwindcss, SiTypescript, SiJavascript, SiMongodb,
  SiPostgresql, SiNextdotjs, SiExpress, SiVite,
} from "react-icons/si";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ TUS TECHS DEL MARQUEE
// ═══════════════════════════════════════════════════════
const TECHS = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#888888" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Docker", icon: FaDocker, color: "#2496ED" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
];
// ═══════════════════════════════════════════════════════

export default function Marquee() {
  const doubled = [...TECHS, ...TECHS];
  return (
    <section className="py-10 my-4 overflow-hidden border-y border-light-border dark:border-dark-border bg-light-card/50 dark:bg-dark-card/50">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-12 w-max"
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((t, i) => {
            const Icon = t.icon;
            return (
              <div key={i} className="flex items-center gap-3 shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                <Icon className="text-3xl" style={{ color: t.color }} />
                <span className="text-base font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  {t.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
`,

  "src/components/Testimonials.jsx": `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ TUS TESTIMONIOS
//  Si no tenés testimonios reales todavía, podés omitir
//  esta sección del App.jsx y agregarla cuando los tengas.
// ═══════════════════════════════════════════════════════
const TESTIMONIALS = [
  {
    name: "Cliente Uno",
    role: "CTO @ Empresa X",
    text: "Trabajar con él fue un antes y un después. Entregó antes de tiempo, con calidad impecable y comunicación clara en todo momento.",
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
    text: "Uno de los devs más sólidos con los que trabajé. Código limpio, buen ojo para UX y siempre dispuesto a ayudar al equipo.",
    rating: 5,
  },
];
// ═══════════════════════════════════════════════════════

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
`,

  "src/App.jsx": `import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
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
`,
};

for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  FASE 6 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");