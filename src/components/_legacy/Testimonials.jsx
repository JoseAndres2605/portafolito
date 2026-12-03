import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  if (!content.testimonials?.length) return null;

  return (
    <section id="testimonials" ref={ref} className="section-container">
      <SectionHeading
        number="07"
        title="Testimonios"
        subtitle="Lo que dicen quienes trabajaron conmigo"
      />

      {/* Mobile: carousel with snap */}
      <div className="md:hidden -mx-6 px-6 overflow-x-auto carousel-snap">
        <div className="flex gap-4 pb-4">
          {content.testimonials.map((tm, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="min-w-[85%] snap-center"
            >
              <div className="relative h-full p-5 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
                <FaQuoteLeft className="text-primary/30 text-2xl mb-3" />
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {tm.text}
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: tm.rating }).map((_, k) => (
                    <FaStar key={k} className="text-yellow-400 text-xs" />
                  ))}
                </div>
                <div className="pt-3 border-t border-light-border dark:border-dark-border">
                  <p className="font-semibold text-sm">{tm.name}</p>
                  <p className="text-xs text-slate-500">{tm.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-500 pb-4">
          ← Deslizá para ver más →
        </p>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {content.testimonials.map((tm, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="relative p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <FaQuoteLeft className="text-primary/30 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {tm.text}
            </p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: tm.rating }).map((_, k) => (
                <FaStar key={k} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border">
              <p className="font-semibold text-sm">{tm.name}</p>
              <p className="text-xs text-slate-500">{tm.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
