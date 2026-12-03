import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function About() {
  const { content } = useContent();
  const a = content.about;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const iniciales = a.iniciales || "JA";
  const foto = a.foto;
  const intereses = a.intereses || [];

  return (
    <section id="about" ref={ref} className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          01 &middot; Sobre mí
        </span>
      </motion.div>

      <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
        {/* Placeholder foto / iniciales */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="md:col-span-4 flex flex-col items-center"
        >
          <div className="relative">
            {foto ? (
              <img
                src={foto}
                alt={p.nombreCompleto}
                className="w-56 h-56 rounded-full object-cover border border-light-border dark:border-dark-border"
              />
            ) : (
              <div
                className="w-56 h-56 rounded-full bg-surface dark:bg-dark-card border border-light-border dark:border-dark-border flex items-center justify-center relative overflow-hidden group"
                aria-label="Foto próximamente"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <span className="font-serif text-7xl font-light text-primary tracking-tight relative">
                  {iniciales}
                </span>
              </div>
            )}
            <span className="block text-center mt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-500">
              {foto ? "" : "Foto próximamente"}
            </span>
          </div>
        </motion.div>

        {/* Historia + datos */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="md:col-span-8"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-light tracking-tight mb-6 text-ink dark:text-slate-100">
            {a.title || "Sobre mí"}
          </h2>

          <div className="space-y-4 mb-8">
            {(a.paragraphs || []).map((t, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed text-balance"
              >
                {t}
              </motion.p>
            ))}
          </div>

          {/* Datos rápidos */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-wider text-stone-500 dark:text-stone-500">
            <span>{p.ubicacion}</span>
            {p.disponible && (
              <>
                <span className="text-stone-400 dark:text-stone-700">·</span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Abierto a colaboraciones
                </span>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Intereses */}
      {intereses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-light tracking-tight mb-10 text-ink dark:text-slate-100">
            Lo que me mueve
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {intereses.map((item, i) => {
              const Icon = getIcon(item.icono || "FaCode");
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.05 }}
                  className="group"
                >
                  <div className="flex items-start gap-3 mb-2">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/8 dark:bg-primary/15 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Icon className="text-sm" />
                    </div>
                    <h4 className="font-serif text-lg font-medium leading-snug text-ink dark:text-slate-100 pt-1">
                      {item.titulo}
                    </h4>
                  </div>
                  <p className="text-sm text-stone-600 dark:text-stone-500 leading-relaxed pl-12">
                    {item.descripcion}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </section>
  );
}
