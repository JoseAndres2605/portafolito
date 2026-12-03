import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useActiveSection } from "../hooks/useActiveSection";

const SECTIONS = [
  { id: "home", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Proyectos" },
  { id: "github", label: "GitHub" },
  { id: "experience", label: "Experiencia" },
  { id: "testimonials", label: "Testimonios" },
  { id: "contact", label: "Contacto" },
];

export default function SectionIndicator() {
  const active = useActiveSection(SECTIONS.map((s) => s.id));
  const [hovered, setHovered] = useState(null);

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        const isHovered = hovered === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            className="relative flex items-center justify-end group"
            aria-label={s.label}
          >
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-6 px-2.5 py-1 rounded-md bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-[10px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap shadow-lg"
                >
                  {s.label}
                </motion.span>
              )}
            </AnimatePresence>
            <motion.div
              animate={{
                width: isActive ? 20 : 8,
                height: 8,
              }}
              transition={{ duration: 0.3 }}
              className={`rounded-full transition-colors ${
                isActive
                  ? "bg-gradient-to-r from-primary to-accent"
                  : "bg-slate-400 dark:bg-slate-600 group-hover:bg-primary"
              }`}
            />
          </a>
        );
      })}
    </div>
  );
}
