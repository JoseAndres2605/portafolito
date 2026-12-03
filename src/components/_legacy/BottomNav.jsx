import { motion } from "framer-motion";
import {
  FaHome, FaUser, FaProjectDiagram, FaBriefcase, FaEnvelope,
} from "react-icons/fa";
import { useActiveSection } from "../hooks/useActiveSection";

const ITEMS = [
  { id: "home", icon: FaHome, label: "Inicio" },
  { id: "about", icon: FaUser, label: "Sobre mí" },
  { id: "projects", icon: FaProjectDiagram, label: "Proyectos" },
  { id: "experience", icon: FaBriefcase, label: "Exp" },
  { id: "contact", icon: FaEnvelope, label: "Contacto" },
];

export default function BottomNav() {
  const active = useActiveSection(ITEMS.map((i) => i.id));

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-3 mb-3 rounded-2xl bg-light-card/95 dark:bg-dark-card/95 backdrop-blur-xl border border-light-border dark:border-dark-border shadow-2xl">
        <div className="flex items-center justify-around px-2 py-2">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="relative flex flex-col items-center justify-center gap-1 py-1.5 px-3 rounded-xl min-w-[52px] min-h-[48px] transition-colors"
                aria-label={item.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="bottom-nav-active"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon
                  className={`relative z-10 text-base transition-colors ${
                    isActive ? "text-primary" : "text-slate-500 dark:text-slate-400"
                  }`}
                />
                <span
                  className={`relative z-10 text-[9px] font-medium transition-colors ${
                    isActive ? "text-primary" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
