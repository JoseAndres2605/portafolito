import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";

export default function Diario() {
  const { content } = useContent();
  const d = content.diario;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!d) return null;

  const entradas = d.entradas || [];

  // Formatear fecha legible
  const fmtFecha = (iso) => {
    if (!iso) return "";
    try {
      const date = new Date(iso);
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  };

  return (
    <section id="diario" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          05 &middot; Diario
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
          {d.titulo || "Diario"}
        </motion.h2>
        {d.subtitulo && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-serif italic text-xl md:text-2xl text-stone-600 dark:text-stone-400"
          >
            {d.subtitulo}
          </motion.p>
        )}
      </div>

      {/* Estado vacío o entradas */}
      {entradas.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative rounded-2xl border border-dashed border-light-border dark:border-dark-border bg-surface dark:bg-dark-card p-12 md:p-20 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent rounded-2xl" />
          <div className="relative max-w-lg mx-auto">
            <p className="font-serif text-2xl md:text-3xl font-light text-ink dark:text-slate-100 mb-4">
              {d.vacio || "Todavía no hay publicaciones."}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-stone-400 dark:text-stone-600">
              Este espacio irá creciendo conmigo
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="max-w-3xl">
          {entradas.map((entry, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="pb-10 mb-10 border-b border-light-border dark:border-dark-border last:border-0"
            >
              {entry.fecha && (
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-stone-500 dark:text-stone-500 mb-3 block">
                  {fmtFecha(entry.fecha)}
                </span>
              )}
              <h3 className="font-serif text-2xl md:text-3xl font-medium mb-4 text-ink dark:text-slate-100">
                {entry.titulo}
              </h3>
              <p className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed whitespace-pre-line">
                {entry.texto}
              </p>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
