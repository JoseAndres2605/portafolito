import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const { content } = useContent();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="section-container">
      <SectionHeading
        number="02"
        title="Skills"
        subtitle="Tecnologías con las que trabajo día a día"
      />

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 md:gap-4">
        {content.skills.map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.4,
                delay: 0.3 + i * 0.04,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ y: -6, scale: 1.05 }}
              className="group aspect-square flex flex-col items-center justify-center rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors cursor-default"
            >
              <Icon
                className="text-3xl md:text-4xl mb-2 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6"
                style={{ color: s.color }}
              />
              <span className="text-[10px] md:text-xs font-medium text-slate-600 dark:text-slate-400 text-center px-1">
                {s.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
