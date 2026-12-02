import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const PROJECTS = [
  {
    title: "Proyecto Uno",
    desc: "App web para gestionar tareas con autenticación y colaboración en tiempo real.",
    tech: ["React","Node.js","MongoDB"],
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800",
    github: "https://github.com/joseandresdev/proyecto1",
    demo: "https://proyecto1.com",
  },
  {
    title: "Proyecto Dos",
    desc: "Dashboard analítico con gráficos interactivos y visualización de datos en vivo.",
    tech: ["React","D3.js","Tailwind"],
    category: "Frontend",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    github: "https://github.com/joseandresdev/proyecto2",
    demo: "https://proyecto2.com",
  },
  {
    title: "Proyecto Tres",
    desc: "API RESTful con autenticación JWT, rate limiting y documentación Swagger.",
    tech: ["Node.js","Express","PostgreSQL"],
    category: "Backend",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    github: "https://github.com/joseandresdev/proyecto3",
    demo: "https://proyecto3.com",
  },
  {
    title: "Proyecto Cuatro",
    desc: "E-commerce completo con carrito, pasarela de pago y panel de admin.",
    tech: ["React","Stripe","Firebase"],
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
    github: "https://github.com/joseandresdev/proyecto4",
    demo: "https://proyecto4.com",
  },
];

const CATEGORIES = ["Todos","Full Stack","Frontend","Backend"];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("Todos");

  const filtered = filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Proyectos
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
      >
        Algunos trabajos que me enorgullecen
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              filter === c
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {filtered.map((p, i) => (
          <motion.article
            key={p.title}
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            className="group rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="relative overflow-hidden aspect-video">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-3">
                <a href={p.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors" aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href={p.demo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/90 hover:bg-white text-slate-900 transition-colors" aria-label="Demo">
                  <FaExternalLinkAlt />
                </a>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
