import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function Tecnologia() {
  const { content } = useContent();
  const t = content.tecnologia;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!t || !t.items?.length) return null;

  return (
    <section id="tecnologia" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          04 &middot; Tecnología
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
          {t.titulo || "Tecnología que exploro"}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed text-balance"
        >
          {t.intro}
        </motion.p>
      </div>

      {/* Grid editorial de tecnologías */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mb-16">
        {t.items.map((item, i) => {
          const Icon = getIcon(item.icono || "FaCode");
          return (
            <motion.div
              key={item.nombre + i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.3 + i * 0.04 }}
              className="group"
            >
              <div className="flex items-start gap-4 mb-3">
                <div
                  className="shrink-0 w-11 h-11 rounded-lg flex items-center justify-center transition-colors duration-300"
                  style={{
                    backgroundColor: (item.color || "#C2410C") + "14",
                  }}
                >
                  <Icon
                    className="text-lg transition-transform duration-300 group-hover:scale-110"
                    style={{ color: item.color || "#C2410C" }}
                  />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="font-serif text-lg font-medium leading-snug text-ink dark:text-slate-100 group-hover:text-primary transition-colors">
                    {item.nombre}
                  </h3>
                </div>
              </div>
              {item.nota && (
                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed pl-[60px]">
                  {item.nota}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* CTA a GitHub */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="pt-8 border-t border-light-border dark:border-dark-border"
      >
        <a
          href={`https://github.com/${p.github}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
        >
          Ver más en mi GitHub <FaArrowRight className="text-sm" />
        </a>
      </motion.div>
    </section>
  );
}
