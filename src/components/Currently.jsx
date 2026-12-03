import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";

export default function Currently() {
  const { content } = useContent();
  const c = content.currently;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!c || !c.items?.length) return null;

  return (
    <section id="currently" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          06 &middot; Ahora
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
          {c.titulo || "Ahora"}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed text-balance"
        >
          Una foto rápida de lo que está en mi cabeza y en mis manos estos días.
        </motion.p>
      </div>

      {/* Grid 2x2 editorial */}
      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10 max-w-4xl">
        {c.items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
            className="border-t border-light-border dark:border-dark-border pt-5"
          >
            <div className="flex items-center gap-3 mb-3">
              {item.emoji && <span className="text-2xl">{item.emoji}</span>}
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
                {item.label}
              </span>
            </div>
            <p className="text-base md:text-lg text-ink dark:text-slate-200 leading-snug font-medium">
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
