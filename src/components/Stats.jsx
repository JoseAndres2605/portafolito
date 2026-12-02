import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { FaCode, FaProjectDiagram, FaUsers, FaCoffee } from "react-icons/fa";

const STATS = [
  { icon: FaCode, value: 3, suffix: "+", label: "Años de experiencia" },
  { icon: FaProjectDiagram, value: 25, suffix: "+", label: "Proyectos completados" },
  { icon: FaUsers, value: 15, suffix: "+", label: "Clientes felices" },
  { icon: FaCoffee, value: 999, suffix: "+", label: "Cafés tomados" },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-container pt-0">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-center hover:border-primary transition-colors"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Icon className="text-primary text-xl" />
              </div>
              <p className="text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                <Counter target={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{s.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
