import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Typed from "react-typed";
import { useLanguage } from "../i18n/LanguageContext";

const HERO = {
  name: "José Andrés",
  github: "https://github.com/joseandresdev",
  linkedin: "https://linkedin.com/in/joseandresdev",
  email: "tu@email.com",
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
          <a href={`mailto:${HERO.email}`} className="hover:text-primary transition-colors">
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
