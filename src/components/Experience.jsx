import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const { content } = useContent();
  const TIMELINE = content.experience;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="section-container">
      <SectionHeading
        number="05"
        title="Experiencia"
        subtitle="Mi trayectoria profesional y académica"
      />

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
              className={`relative flex mb-12 md:mb-16 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
            >
              <div
                className={`w-full md:w-1/2 ${
                  isLeft ? "md:pr-12 pl-16 md:pl-0" : "md:pl-12 pl-16"
                }`}
              >
                <div className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 group">
                  <span className="text-xs font-semibold text-primary mb-1 block font-mono">
                    {item.period}
                  </span>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
              <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 10 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/40 cursor-default"
                >
                  <Icon />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
