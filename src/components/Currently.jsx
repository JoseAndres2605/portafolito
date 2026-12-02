import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

const COLORS = [
  "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  "from-purple-500/20 to-pink-500/20 border-purple-500/30",
  "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  "from-amber-500/20 to-orange-500/20 border-amber-500/30",
];

export default function Currently() {
  const { content } = useContent();
  const data = content.currently;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (!data?.items?.length) return null;

  return (
    <section id="currently" ref={ref} className="section-container">
      <SectionHeading
        number="05.5"
        title={data.title || "Ahora"}
        subtitle={data.subtitle || "En qué ando metido estos días"}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto">
        {data.items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className={`relative p-5 rounded-2xl bg-gradient-to-br ${COLORS[i % COLORS.length]} backdrop-blur-sm border hover:-translate-y-1 transition-all duration-300 group`}
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl shrink-0 group-hover:scale-110 transition-transform">
                {item.emoji || "✨"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
