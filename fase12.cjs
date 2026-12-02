// fase12.cjs — Bento Grid + About redesign + micro-interactions premium
const fs = require("fs");
const path = require("path");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const files = {};

// ═══════════════════════════════════════════════════════
// 1. BentoProjects — reemplaza Projects.jsx
// ═══════════════════════════════════════════════════════
files["src/components/Projects.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";

const BENTO_SIZES = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
];

export default function Projects() {
  const { content } = useContent();
  const PROJECTS = content.projects || [];
  const CATEGORIES = ["Todos", ...new Set(PROJECTS.map((p) => p.category))];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("Todos");

  const filtered =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const isFiltered = filter !== "Todos";

  return (
    <section id="projects" ref={ref} className="section-container">
      <SectionHeading
        number="04"
        title="Proyectos"
        subtitle="Algunos trabajos que me enorgullecen"
      />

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
            className={\`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 \${
              filter === c
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary text-slate-600 dark:text-slate-400 hover:text-primary"
            }\`}
          >
            {c}
          </button>
        ))}
      </motion.div>

      <div
        className={\`grid gap-4 md:gap-5 \${
          isFiltered
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 md:grid-cols-3 md:auto-rows-[220px]"
        }\`}
      >
        {filtered.map((p, i) => {
          const sizeClass = isFiltered
            ? ""
            : BENTO_SIZES[i % BENTO_SIZES.length];
          const isFeatured = !isFiltered && i === 0;

          return (
            <motion.div
              key={p.title + i}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className={sizeClass}
            >
              <TiltCard maxTilt={6} className="h-full tilt-wrap">
                <article
                  className={\`relative h-full rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group \${
                    isFeatured ? "min-h-[220px]" : "min-h-[220px]"
                  }\`}
                >
                  <div
                    className={\`relative overflow-hidden \${
                      isFeatured ? "h-1/2 md:h-[55%]" : "h-[55%]"
                    }\`}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-card dark:from-dark-card via-transparent to-transparent opacity-90" />
                    {isFeatured && (
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                        <FaStar className="text-[9px]" /> Destacado
                      </div>
                    )}
                  </div>

                  <div
                    className={\`p-4 md:p-5 flex flex-col justify-between \${
                      isFeatured ? "h-1/2 md:h-[45%]" : "h-[45%]"
                    }\`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3
                          className={\`font-bold leading-tight group-hover:text-primary transition-colors \${
                            isFeatured ? "text-lg md:text-xl" : "text-base"
                          }\`}
                        >
                          {p.title}
                        </h3>
                        <div className="flex gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                            aria-label="GitHub"
                          >
                            <FaGithub className="text-xs" />
                          </a>
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                            aria-label="Demo"
                          >
                            <FaExternalLinkAlt className="text-xs" />
                          </a>
                        </div>
                      </div>
                      <p
                        className={\`text-slate-600 dark:text-slate-400 mb-3 \${
                          isFeatured
                            ? "text-sm line-clamp-3"
                            : "text-xs line-clamp-2"
                        }\`}
                      >
                        {p.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.slice(0, isFeatured ? 5 : 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-primary/10 text-primary font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 2. About rediseñado
// ═══════════════════════════════════════════════════════
files["src/components/About.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { content } = useContent();
  const a = content.about;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-container">
      <SectionHeading
        number="01"
        title={a.title}
        subtitle={a.subtitle}
      />

      <div className="grid md:grid-cols-5 gap-10 md:gap-12 items-start">
        {/* LEFT — code card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-2xl opacity-30" />
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-1">
            <div className="bg-dark-card rounded-[22px] p-6 border border-dark-border">
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="ml-2 text-[10px] text-slate-500 font-mono">about.js</span>
              </div>
              <div className="font-mono text-xs md:text-sm text-slate-300 space-y-1.5 leading-relaxed">
                <p><span className="text-purple-400">const</span> <span className="text-yellow-300">dev</span> = <span className="text-cyan-400">{"{"}</span></p>
                <p className="pl-4"><span className="text-slate-400">nombre:</span> <span className="text-green-400">"{p.nombreCompleto}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">rol:</span> <span className="text-green-400">"{p.rol}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">ubicación:</span> <span className="text-green-400">"{p.ubicacion}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">disponible:</span> <span className="text-orange-400">{String(p.disponible)}</span>,</p>
                <p className="pl-4"><span className="text-slate-400">email:</span> <span className="text-green-400">"{p.email}"</span>,</p>
                <p><span className="text-cyan-400">{"}"}</span>;</p>
              </div>
            </div>
          </div>

          {/* Avatar circle float */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -right-5 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl md:text-3xl font-extrabold shadow-2xl border-4 border-light-bg dark:border-dark-bg"
          >
            {p.nombre.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
          </motion.div>
        </motion.div>

        {/* RIGHT — text + highlights */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-3 space-y-6"
        >
          <div className="space-y-4">
            {a.paragraphs.map((t, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
                className="text-slate-600 dark:text-slate-400 leading-relaxed text-balance"
              >
                {t}
              </motion.p>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            {a.highlights.map((h, i) => {
              const Icon = getIcon(h.icon);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all group"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-0.5 flex items-center gap-2">
                      {h.title}
                      <FaCheckCircle className="text-green-500 text-xs" />
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {h.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
`;

// ═══════════════════════════════════════════════════════
// 3. SectionHeading con smooth scroll offset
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
          <span className="text-primary font-mono text-xs tracking-[0.2em] uppercase font-bold">
            {number}
          </span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4"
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
// 4. Skills — con SectionHeading
// ═══════════════════════════════════════════════════════
files["src/components/Skills.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="section-container">
      <SectionHeading
        number="02"
        title="Skills"
        subtitle="Tecnologías con las que trabajo día a día"
      />

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 md:gap-4">
        {content.skills.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.4,
                delay: 0.3 + i * 0.04,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="group aspect-square flex flex-col items-center justify-center rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors cursor-default"
            >
              <Icon
                className="text-3xl md:text-4xl mb-2 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
                style={{ color: s.color }}
              />
              <span className="text-[10px] md:text-xs font-medium text-slate-600 dark:text-slate-400 text-center px-1">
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

// ═══════════════════════════════════════════════════════
// 5. Experience con SectionHeading
// ═══════════════════════════════════════════════════════
files["src/components/Experience.jsx"] = `import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const { content } = useContent();
  const TIMELINE = content.experience;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-container">
      <SectionHeading
        number="05"
        title="Experiencia"
        subtitle="Mi trayectoria profesional y académica"
      />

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
              className={\`relative flex mb-12 md:mb-16 \${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row\`}
            >
              <div
                className={\`w-full md:w-1/2 \${
                  isLeft ? "md:pr-12 pl-16 md:pl-0" : "md:pl-12 pl-16"
                }\`}
              >
                <div className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 group">
                  <span className="text-xs font-semibold text-primary mb-1 block font-mono">
                    {item.period}
                  </span>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/40 cursor-default"
                >
                  <Icon />
                </motion.div>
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
// 6. Contact con SectionHeading
// ═══════════════════════════════════════════════════════
const contactPath = "src/components/Contact.jsx";
if (fs.existsSync(contactPath)) {
  let c = fs.readFileSync(contactPath, "utf8");
  if (!c.includes("SectionHeading")) {
    c = c.replace(
      /import \{ useContent \} from "\.\.\/context\/ContentContext";/,
      `import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";`
    );
    c = c.replace(
      /<motion\.h2[\s\S]*?<\/motion\.p>\s*/,
      `<SectionHeading number="06" title={c.title} subtitle={c.subtitle} />\n\n      `
    );
    files[contactPath] = c;
  }
}

// ═══════════════════════════════════════════════════════
// 7. Testimonials con SectionHeading
// ═══════════════════════════════════════════════════════
const testPath = "src/components/Testimonials.jsx";
if (fs.existsSync(testPath)) {
  let c = fs.readFileSync(testPath, "utf8");
  if (!c.includes("SectionHeading")) {
    c = c.replace(
      /import \{ useContent \} from "\.\.\/context\/ContentContext";/,
      `import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";`
    );
    c = c.replace(
      /<motion\.h2[\s\S]*?<\/motion\.p>\s*/,
      `<SectionHeading number="07" title="Testimonios" subtitle="Lo que dicen quienes trabajaron conmigo" />\n\n      `
    );
    files[testPath] = c;
  }
}

// ═══════════════════════════════════════════════════════
// 8. index.css — smooth scroll offset + shine buttons + underline animado
// ═══════════════════════════════════════════════════════
const cssPath = "src/index.css";
let css = fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

// fix scroll offset
css = css.replace(
  /html \{ scroll-behavior: smooth; \}/,
  `html { scroll-behavior: smooth; scroll-padding-top: 80px; }`
);

if (!css.includes("/* fase12 */")) {
  css += `

/* fase12 — premium micro-interactions */
.btn-primary {
  position: relative;
  overflow: hidden;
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
    rgba(255, 255, 255, 0.3),
    transparent
  );
  transition: left 0.5s ease;
}
.btn-primary:hover::before {
  left: 100%;
}

/* animated underline para links */
.link-underline {
  position: relative;
  display: inline-block;
}
.link-underline::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -2px;
  width: 0;
  height: 2px;
  background: linear-gradient(to right, #6366f1, #8b5cf6);
  transition: width 0.3s ease, left 0.3s ease;
}
.link-underline:hover::after {
  width: 100%;
  left: 0;
}

/* smooth heading split animation on scroll */
@keyframes revealUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
}
files[cssPath] = css;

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
console.log("\x1b[32m  ✅  FASE 12 COMPLETA\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");