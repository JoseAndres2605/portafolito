import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FaCode, FaRocket, FaLightbulb } from "react-icons/fa";

const ABOUT = {
  title: "Sobre mí",
  paragraphs: ["Soy desarrollador full stack apasionado por crear experiencias web que se sientan rápidas y naturales. Me gusta resolver problemas reales con código limpio y buen diseño.","Cuando no estoy programando, estoy aprendiendo nuevas tecnologías, contribuyendo a open source o experimentando con side projects."],
  highlights: [
    { icon: FaCode, title: "Código limpio", desc: "Escribo código mantenible, testeable y escalable." },
    { icon: FaRocket, title: "Performance", desc: "Optimizo cada milisegundo para una UX fluida." },
    { icon: FaLightbulb, title: "Producto", desc: "Pienso en el usuario final, no solo en la feature." },
  ],
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        {ABOUT.title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Un poco sobre quién soy y cómo trabajo
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {p}
            </p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-20" />
          <div className="relative bg-light-card dark:bg-dark-card rounded-2xl p-8 border border-light-border dark:border-dark-border">
            <div className="font-mono text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <p><span className="text-primary">const</span> dev = {"{"}</p>
              <p className="pl-4">nombre: <span className="text-accent">"José Andrés Pérez"</span>,</p>
              <p className="pl-4">rol: <span className="text-accent">"Full Stack Developer"</span>,</p>
              <p className="pl-4">ubicación: <span className="text-accent">"Colombia"</span>,</p>
              <p className="pl-4">disponible: <span className="text-green-500">true</span>,</p>
              <p>{"}"};</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {ABOUT.highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="group p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="text-primary text-xl" />
              </div>
              <h3 className="font-semibold mb-2">{h.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{h.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
