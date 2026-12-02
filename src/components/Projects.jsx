import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import { useContent } from "../context/ContentContext";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";

const BENTO_SIZES = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
];

export default function Projects() {
  const { content } = useContent();
  const PROJECTS = content.projects || [];
  const CATEGORIES = ["Todos", ...new Set(PROJECTS.map((p) => p.category))];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("Todos");

  const filtered =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const isFiltered = filter !== "Todos";

  return (
    <section id="projects" ref={ref} className="section-container">
      <SectionHeading
        number="04"
        title="Proyectos"
        subtitle="Algunos trabajos que me enorgullecen"
      />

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
            className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === c
                ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30"
                : "bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary text-slate-600 dark:text-slate-400 hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </motion.div>

      <div
        className={`grid gap-4 md:gap-5 ${
          isFiltered
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 md:grid-cols-3 md:auto-rows-[220px]"
        }`}
      >
        {filtered.map((p, i) => {
          const sizeClass = isFiltered
            ? ""
            : BENTO_SIZES[i % BENTO_SIZES.length];
          const isFeatured = !isFiltered && i === 0;

          return (
            <motion.div
              key={p.title + i}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className={sizeClass}
            >
              <TiltCard maxTilt={6} className="h-full tilt-wrap">
                <article
                  className={`relative h-full rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group ${
                    isFeatured ? "min-h-[220px]" : "min-h-[220px]"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isFeatured ? "h-1/2 md:h-[55%]" : "h-[55%]"
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-light-card dark:from-dark-card via-transparent to-transparent opacity-90" />
                    {isFeatured && (
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                        <FaStar className="text-[9px]" /> Destacado
                      </div>
                    )}
                  </div>

                  <div
                    className={`p-4 md:p-5 flex flex-col justify-between ${
                      isFeatured ? "h-1/2 md:h-[45%]" : "h-[45%]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3
                          className={`font-bold leading-tight group-hover:text-primary transition-colors ${
                            isFeatured ? "text-lg md:text-xl" : "text-base"
                          }`}
                        >
                          {p.title}
                        </h3>
                        <div className="flex gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                            aria-label="GitHub"
                          >
                            <FaGithub className="text-xs" />
                          </a>
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                            aria-label="Demo"
                          >
                            <FaExternalLinkAlt className="text-xs" />
                          </a>
                        </div>
                      </div>
                      <p
                        className={`text-slate-600 dark:text-slate-400 mb-3 ${
                          isFeatured
                            ? "text-sm line-clamp-3"
                            : "text-xs line-clamp-2"
                        }`}
                      >
                        {p.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.slice(0, isFeatured ? 5 : 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-primary/10 text-primary font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
