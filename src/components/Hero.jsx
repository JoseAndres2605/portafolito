import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import { useLanguage } from "../i18n/LanguageContext";

export default function Hero() {
  const { content } = useContent();
  const { lang } = useLanguage();
  const p = content.perfil;
  const h = content.hero;

  const greeting = lang === "en" ? "Hello, I'm" : "Hola, soy";
  const bio = lang === "en" ? (h?.bioEn || p.bio) : p.bio;
  const ctaText = lang === "en" ? "Explore my space" : "Conoce mi espacio";

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-6 pt-28 pb-20 overflow-hidden"
    >
      <div className="max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Espacio personal
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.05] mb-8 text-ink dark:text-slate-100"
        >
          {greeting}{" "}
          <span className="italic font-normal text-primary">
            {p.nombre}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-stone-600 dark:text-stone-400 leading-relaxed mb-12"
        >
          {bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a href="#about" className="btn-primary">
            {ctaText}
          </a>
          <a
            href="#lunify"
            className="px-6 py-3 rounded-lg border border-light-border dark:border-dark-border text-ink dark:text-slate-100 font-medium hover:border-primary hover:text-primary transition-all"
          >
            Ver Lunify
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-6 text-stone-500 dark:text-stone-400"
        >
          <a
            href={`https://github.com/${p.github}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <FaGithub className="text-xl" />
          </a>
          <a
            href={`https://linkedin.com/in/${p.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="text-xl" />
          </a>
          <a
            href={`mailto:${p.email}`}
            className="hover:text-primary transition-colors"
            aria-label="Email"
          >
            <FaEnvelope className="text-xl" />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 dark:text-stone-600 hover:text-primary transition-colors"
        aria-label="Ir a Sobre mí"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaArrowDown className="text-lg" />
        </motion.div>
      </motion.a>
    </section>
  );
}
