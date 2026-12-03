import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Projects() {
  const { content } = useContent();
  const PROJECTS = content.projects || [];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const categories = ["Todos", ...Array.from(new Set(PROJECTS.map((p) => p.category).filter(Boolean)))];
  const showFilters = PROJECTS.length >= 4 && categories.length > 2;
  const [filter, setFilter] = useState("Todos");

  const filtered =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          03 &middot; Proyectos y experimentos
        </span>
      </motion.div>

      {/* Header */}
      <div className="max-w-3xl mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-[1.1] mb-6 text-ink dark:text-slate-100"
        >
          Cosas que voy construyendo
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed text-balance"
        >
          Un registro de proyectos, experimentos e ideas que he llevado a código. Algunos están pulidos, otros están en proceso — todos me enseñaron algo.
        </motion.p>
      </div>

      {/* Filtros (solo si tiene sentido) */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === c
                  ? "bg-primary text-white"
                  : "bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border text-stone-600 dark:text-stone-400 hover:border-primary hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>
      )}

      {/* Estado vacío */}
      {PROJECTS.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative rounded-2xl border border-dashed border-light-border dark:border-dark-border bg-surface dark:bg-dark-card p-12 md:p-20 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent rounded-2xl" />
          <div className="relative max-w-lg mx-auto">
            <p className="font-serif text-2xl md:text-3xl font-light text-ink dark:text-slate-100 mb-4">
              Mis proyectos aparecerán acá
            </p>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-8 leading-relaxed">
              Estoy trabajando en nuevos experimentos. Mientras tanto, te invito a conocer Lunify — mi proyecto principal.
            </p>
            <a
              href="#lunify"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              Conocer Lunify <FaArrowRight className="text-sm" />
            </a>
          </div>
        </motion.div>
      ) : (
        /* Grid editorial */
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
          {filtered.map((p, i) => (
            <motion.article
              key={p.title + i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="group"
            >
              {/* Imagen o placeholder */}
              <a
                href={p.demo || p.github || "#"}
                target={p.demo || p.github ? "_blank" : undefined}
                rel="noreferrer"
                className="block aspect-[16/10] rounded-xl overflow-hidden bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border mb-5 relative"
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                    <span className="font-serif text-2xl font-light text-stone-400 dark:text-stone-600 relative">
                      {p.title}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
              </a>

              {/* Contenido */}
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="font-serif text-xl md:text-2xl font-medium leading-snug text-ink dark:text-slate-100 group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <div className="flex gap-3 shrink-0 pt-1">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-stone-500 dark:text-stone-400 hover:text-primary transition-colors"
                      aria-label={`GitHub de ${p.title}`}
                    >
                      <FaGithub className="text-base" />
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-stone-500 dark:text-stone-400 hover:text-primary transition-colors"
                      aria-label={`Demo de ${p.title}`}
                    >
                      <FaExternalLinkAlt className="text-sm" />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed mb-3">
                {p.desc}
              </p>

              {p.tech && p.tech.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-500"
                    >
                      {t}
                      {p.tech.indexOf(t) < p.tech.length - 1 && <span className="mx-1.5">·</span>}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
