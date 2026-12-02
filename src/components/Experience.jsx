import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const TIMELINE = [
  {
    type: "work",
    title: "Desarrollador Full Stack",
    company: "Empresa Actual",
    period: "2023 — Presente",
    desc: "Desarrollo de aplicaciones web con React y Node.js. Lideré la migración a microfrontends.",
  },
  {
    type: "work",
    title: "Frontend Developer",
    company: "Empresa Anterior",
    period: "2021 — 2023",
    desc: "Construí interfaces con React, mejoré la performance en 40% y reduje el bundle size.",
  },
  {
    type: "edu",
    title: "Ingeniería en Sistemas",
    company: "Tu Universidad",
    period: "2017 — 2021",
    desc: "Graduado con honores. Tesis sobre arquitecturas serverless.",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Experiencia
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Mi trayectoria profesional y académica
      </motion.p>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />

        {TIMELINE.map((item, i) => {
          const Icon = item.type === "work" ? FaBriefcase : FaGraduationCap;
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className={`relative flex mb-12 md:mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}
            >
              <div className={`w-full md:w-1/2 ${isLeft ? "md:pr-12 pl-16 md:pl-0" : "md:pl-12 pl-16"}`}>
                <div className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors">
                  <span className="text-xs font-semibold text-primary mb-1 block">{item.period}</span>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>

              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/30">
                  <Icon />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
