// fase4.cjs — Preloader + BackgroundBlobs + Hero con typing + SEO técnico + Analytics
const fs = require("fs");
const path = require("path");

const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {
  "src/components/Preloader.jsx": `import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════
//  👇 Cambiá tu marca acá
// ═══════════════════════════════════════════════════════
const BRAND = "TuNombre.";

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
`,

  "src/components/BackgroundBlobs.jsx": `import { motion } from "framer-motion";

export default function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{ x: [0, 120, 0], y: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-primary/20 dark:bg-primary/10 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -120, 0], y: [0, 80, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-accent/20 dark:bg-accent/10 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, 100, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[45%] right-[30%] w-[300px] h-[300px] rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-[100px]"
      />
    </div>
  );
}
`,

  "src/components/Hero.jsx": `import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Typed from "react-typed";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ ACÁ
// ═══════════════════════════════════════════════════════
const HERO = {
  name: "Tu Nombre",
  roles: [
    "Desarrollador Full Stack",
    "Frontend Engineer",
    "Backend Developer",
    "Problem Solver",
  ],
  bio: "Construyo aplicaciones web modernas, rápidas y con buena UX. Apasionado por React, Node.js y el diseño limpio.",
  github: "https://github.com/tuuser",
  linkedin: "https://linkedin.com/in/tuuser",
  email: "tu@email.com",
};
// ═══════════════════════════════════════════════════════

export default function Hero() {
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
          ¡Hola! Soy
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
            strings={HERO.roles}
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
          {HERO.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <a href="#projects" className="btn-primary">
            Ver proyectos
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all"
          >
            Contactame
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
`,

  "src/App.jsx": `import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubProjects from "./components/GitHubProjects";
import Experience from "./components/Experience";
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
        <Skills />
        <Projects />
        <GitHubProjects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
`,

  "public/robots.txt": `User-agent: *
Allow: /

Sitemap: https://tudominio.com/sitemap.xml
`,

  "public/sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tudominio.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
};

for (const [file, content] of Object.entries(files)) {
  const dir = path.dirname(file);
  if (dir && dir !== "." && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, content, "utf8");
  ok(file);
}

// Parchear index.html para agregar analytics comentado
const indexPath = "index.html";
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, "utf8");
  const analyticsSnippet = `
    <!-- ═══ ANALYTICS (activá cuando quieras) ═══
    Google Analytics 4: reemplazá G-XXXXXXXXXX con tu Measurement ID
    y descomentá este bloque. También funciona Vercel Analytics
    agregando <Analytics /> de '@vercel/analytics/react'.

    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    </script>
    -->`;

  if (!html.includes("ANALYTICS")) {
    html = html.replace("</head>", analyticsSnippet + "\\n  </head>");
    fs.writeFileSync(indexPath, html, "utf8");
    ok("index.html (analytics comment agregado)");
  }
}

console.log("");
console.log("\\x1b[32m============================================\\x1b[0m");
console.log("\\x1b[32m  ✅  FASE 4 COMPLETA\\x1b[0m");
console.log("\\x1b[32m============================================\\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");