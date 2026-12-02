import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { content } = useContent();
  const a = content.about;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-container">
      <SectionHeading
        number="01"
        title={a.title}
        subtitle={a.subtitle}
      />

      <div className="grid md:grid-cols-5 gap-10 md:gap-12 items-start">
        {/* LEFT — code card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-2xl opacity-30" />
          <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-1">
            <div className="bg-dark-card rounded-[22px] p-6 border border-dark-border">
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="ml-2 text-[10px] text-slate-500 font-mono">about.js</span>
              </div>
              <div className="font-mono text-xs md:text-sm text-slate-300 space-y-1.5 leading-relaxed">
                <p><span className="text-purple-400">const</span> <span className="text-yellow-300">dev</span> = <span className="text-cyan-400">{"{"}</span></p>
                <p className="pl-4"><span className="text-slate-400">nombre:</span> <span className="text-green-400">"{p.nombreCompleto}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">rol:</span> <span className="text-green-400">"{p.rol}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">ubicación:</span> <span className="text-green-400">"{p.ubicacion}"</span>,</p>
                <p className="pl-4"><span className="text-slate-400">disponible:</span> <span className="text-orange-400">{String(p.disponible)}</span>,</p>
                <p className="pl-4"><span className="text-slate-400">email:</span> <span className="text-green-400">"{p.email}"</span>,</p>
                <p><span className="text-cyan-400">{"}"}</span>;</p>
              </div>
            </div>
          </div>

          {/* Avatar circle float */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -right-5 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl md:text-3xl font-extrabold shadow-2xl border-4 border-light-bg dark:border-dark-bg"
          >
            {p.nombre.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}
          </motion.div>
        </motion.div>

        {/* RIGHT — text + highlights */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="md:col-span-3 space-y-6"
        >
          <div className="space-y-4">
            {a.paragraphs.map((t, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
                className="text-slate-600 dark:text-slate-400 leading-relaxed text-balance"
              >
                {t}
              </motion.p>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            {a.highlights.map((h, i) => {
              const Icon = getIcon(h.icon);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all group"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-0.5 flex items-center gap-2">
                      {h.title}
                      <FaCheckCircle className="text-green-500 text-xs" />
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {h.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
