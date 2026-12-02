import { motion } from "framer-motion";
import { useContent } from "../context/ContentContext";
import { getIcon } from "../utils/iconMap";

export default function Marquee() {
  const { content } = useContent();
  const doubled = [...content.marquee, ...content.marquee];
  return (
    <section className="py-10 my-4 overflow-hidden border-y border-light-border dark:border-dark-border bg-light-card/50 dark:bg-dark-card/50">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10 pointer-events-none" />
        <motion.div className="flex gap-12 w-max" animate={{ x: [0, "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          {doubled.map((t, i) => {
            const Icon = getIcon(t.icon);
            return (
              <div key={i} className="flex items-center gap-3 shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                <Icon className="text-3xl" style={{ color: t.color }} />
                <span className="text-base font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap">{t.name}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
