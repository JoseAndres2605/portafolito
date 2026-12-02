import { motion } from "framer-motion";
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaAws, FaGitAlt, FaHtml5, FaCss3Alt,
} from "react-icons/fa";
import {
  SiTailwindcss, SiTypescript, SiJavascript, SiMongodb,
  SiPostgresql, SiNextdotjs, SiExpress, SiVite,
} from "react-icons/si";

// ═══════════════════════════════════════════════════════
//  👇 EDITÁ TUS TECHS DEL MARQUEE
// ═══════════════════════════════════════════════════════
const TECHS = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#888888" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Docker", icon: FaDocker, color: "#2496ED" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
];
// ═══════════════════════════════════════════════════════

export default function Marquee() {
  const doubled = [...TECHS, ...TECHS];
  return (
    <section className="py-10 my-4 overflow-hidden border-y border-light-border dark:border-dark-border bg-light-card/50 dark:bg-dark-card/50">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-12 w-max"
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((t, i) => {
            const Icon = t.icon;
            return (
              <div key={i} className="flex items-center gap-3 shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                <Icon className="text-3xl" style={{ color: t.color }} />
                <span className="text-base font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  {t.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
