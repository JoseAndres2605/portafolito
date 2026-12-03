import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FaExternalLinkAlt, FaGithub, FaGlobe,
  FaPuzzlePiece, FaPaintBrush, FaArrowRight,
} from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Lunify() {
  const { content } = useContent();
  const l = content.lunify;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!l) return null;

  const enlaces = l.enlaces || {};
  const hasCapturas = (l.capturas || []).length > 0;

  return (
    <section id="lunify" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          02 &middot; Proyecto destacado
        </span>
      </motion.div>

      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-[1.05] mb-4 text-ink dark:text-slate-100"
        >
          {l.titulo || "Lunify"}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-serif italic text-xl md:text-2xl text-stone-600 dark:text-stone-400 mb-6"
        >
          {l.subtitulo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/15 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">{l.estado}</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed text-balance"
        >
          {l.descripcion}
        </motion.p>
      </div>

      {/* Capturas: placeholder o grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-20"
      >
        {hasCapturas ? (
          <div className="grid md:grid-cols-2 gap-4">
            {l.capturas.map((c, i) => (
              <figure key={i} className="rounded-2xl overflow-hidden border border-light-border dark:border-dark-border">
                <img src={c.url} alt={c.caption || `Captura ${i + 1}`} className="w-full h-auto" loading="lazy" />
                {c.caption && <figcaption className="p-3 text-xs text-stone-500 text-center">{c.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="relative rounded-2xl border border-dashed border-light-border dark:border-dark-border bg-surface dark:bg-dark-card p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent rounded-2xl" />
            <div className="relative">
              <p className="font-serif text-2xl md:text-3xl font-light text-stone-400 dark:text-stone-500 mb-3">
                Capturas próximamente
              </p>
              <p className="text-xs font-mono uppercase tracking-[0.15em] text-stone-400 dark:text-stone-600">
                Contenido provisional
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Características */}
      {l.caracteristicas?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight mb-8 text-ink dark:text-slate-100">
            Qué ofrece
          </h3>
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            {l.caracteristicas.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.06 }}
                className="border-t border-light-border dark:border-dark-border pt-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary block mb-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-serif text-lg font-medium mb-2 text-ink dark:text-slate-100">
                  {c.titulo}
                </h4>
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                  {c.descripcion}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Plataformas + Tecnologías */}
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-stone-500 dark:text-stone-500 mb-4">
            Plataformas
          </h4>
          <div className="flex flex-wrap gap-2">
            {(l.plataformas || []).map((p, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-md bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border font-mono text-xs text-ink dark:text-slate-200"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-stone-500 dark:text-stone-500 mb-4">
            Tecnologías
          </h4>
          <div className="flex flex-wrap gap-2">
            {(l.tecnologias || []).map((t, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-md bg-primary/8 dark:bg-primary/15 border border-primary/15 font-mono text-xs text-primary"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Idiomas */}
      {l.idiomas?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mb-16"
        >
          <h4 className="font-mono text-xs uppercase tracking-[0.15em] text-stone-500 dark:text-stone-500 mb-4">
            Idiomas ({l.idiomas.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {l.idiomas.map((idioma, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded text-xs text-stone-600 dark:text-stone-400 bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border"
              >
                {idioma}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Enlaces */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.75 }}
        className="flex flex-wrap gap-3 pt-8 border-t border-light-border dark:border-dark-border"
      >
        {enlaces.web && (
          <a href={enlaces.web} target="_blank" rel="noreferrer" className="btn-primary inline-flex items-center gap-2">
            <FaGlobe /> Ver en vivo
          </a>
        )}
        {enlaces.github && (
          <a
            href={enlaces.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-light-border dark:border-dark-border text-ink dark:text-slate-100 font-medium hover:border-primary hover:text-primary transition-all"
          >
            <FaGithub /> GitHub
          </a>
        )}
        {enlaces.plugins && (
          <a
            href={enlaces.plugins}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-light-border dark:border-dark-border text-ink dark:text-slate-100 font-medium hover:border-primary hover:text-primary transition-all"
          >
            <FaPuzzlePiece /> Plugins
          </a>
        )}
        {enlaces.themes && (
          <a
            href={enlaces.themes}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-light-border dark:border-dark-border text-ink dark:text-slate-100 font-medium hover:border-primary hover:text-primary transition-all"
          >
            <FaPaintBrush /> Themes
          </a>
        )}
      </motion.div>
    </section>
  );
}
