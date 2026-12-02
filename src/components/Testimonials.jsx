import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TESTIMONIALS = [
  {
    name: "Cliente Uno",
    role: "CTO @ Empresa X",
    text: "Trabajar con él fue un antes y un después. Entregó antes de tiempo, con calidad impecable y comunicación clara.",
    rating: 5,
  },
  {
    name: "Cliente Dos",
    role: "Founder @ Startup Y",
    text: "Entendió el producto desde el primer día. Rediseñó nuestra plataforma y mejoramos la conversión en un 40%.",
    rating: 5,
  },
  {
    name: "Colega Tres",
    role: "Tech Lead @ Empresa Z",
    text: "Uno de los devs más sólidos con los que trabajé. Código limpio, buen ojo para UX y siempre dispuesto a ayudar.",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Testimonios
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Lo que dicen quienes trabajaron conmigo
      </motion.p>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((tm, i) => (
          <motion.div
            key={tm.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            className="relative p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <FaQuoteLeft className="text-primary/30 text-3xl mb-4" />
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{tm.text}</p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: tm.rating }).map((_, k) => (
                <FaStar key={k} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <div className="pt-3 border-t border-light-border dark:border-dark-border">
              <p className="font-semibold text-sm">{tm.name}</p>
              <p className="text-xs text-slate-500">{tm.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
