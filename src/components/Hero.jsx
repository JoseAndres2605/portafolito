import { motion } from "framer-motion";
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
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient-shift animate-gradient-shift bg-clip-text text-transparent">{p.nombre}</span>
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
            <a href={`https://github.com/${p.github}`} target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all"><FaGithub /></a>
            <a href={`https://linkedin.com/in/${p.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-primary hover:-translate-y-1 transition-all"><FaLinkedin /></a>
            <a href={`mailto:${p.email}`} className="hover:text-primary hover:-translate-y-1 transition-all"><FaEnvelope /></a>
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
