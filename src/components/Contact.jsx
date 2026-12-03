import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

const EMAILJS = {
  SERVICE_ID: "TU_SERVICE_ID",
  TEMPLATE_ID: "TU_TEMPLATE_ID",
  PUBLIC_KEY: "TU_PUBLIC_KEY",
};

export default function Contact() {
  const { content } = useContent();
  const c = content.contact;
  const p = content.perfil;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ from_name: "", from_email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_ID, form, EMAILJS.PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        setForm({ from_name: "", from_email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      })
      .catch(() => {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      });
  };

  return (
    <section id="contact" ref={ref} className="section-container">
      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          07 &middot; Contacto
        </span>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* LEFT: texto + enlaces */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-[1.1] mb-6 text-ink dark:text-slate-100">
            {c?.title || "Contacto"}
          </h2>
          <p className="text-base md:text-lg text-stone-600 dark:text-stone-400 leading-relaxed mb-10">
            {c?.description ||
              "¿Tenés una idea, una pregunta o simplemente querés hablar? Escribime."}
          </p>

          <div className="space-y-1">
            <a
              href={`mailto:${p.email}`}
              className="group flex items-center justify-between gap-4 py-4 border-b border-light-border dark:border-dark-border hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-stone-400 group-hover:text-primary transition-colors" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-1">
                    Email
                  </span>
                  <span className="text-sm md:text-base text-ink dark:text-slate-200">
                    {p.email}
                  </span>
                </div>
              </div>
              <FaArrowRight className="text-xs text-stone-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </a>

            <a
              href={`https://github.com/${p.github}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-4 border-b border-light-border dark:border-dark-border hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-3">
                <FaGithub className="text-stone-400 group-hover:text-primary transition-colors" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-1">
                    GitHub
                  </span>
                  <span className="text-sm md:text-base text-ink dark:text-slate-200">
                    @{p.github}
                  </span>
                </div>
              </div>
              <FaArrowRight className="text-xs text-stone-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </a>

            <a
              href={`https://linkedin.com/in/${p.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-4 border-b border-light-border dark:border-dark-border hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-stone-400 group-hover:text-primary transition-colors" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-1">
                    LinkedIn
                  </span>
                  <span className="text-sm md:text-base text-ink dark:text-slate-200">
                    @{p.linkedin}
                  </span>
                </div>
              </div>
              <FaArrowRight className="text-xs text-stone-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: formulario */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-2"
              >
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                name="from_name"
                value={form.from_name}
                onChange={handleChange}
                required
                placeholder="Tu nombre"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-light-border dark:border-dark-border text-ink dark:text-slate-100 placeholder-stone-400 focus:outline-none focus:border-primary transition-colors text-base"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="from_email"
                value={form.from_email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-light-border dark:border-dark-border text-ink dark:text-slate-100 placeholder-stone-400 focus:outline-none focus:border-primary transition-colors text-base"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-2"
              >
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tu mensaje..."
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-light-border dark:border-dark-border text-ink dark:text-slate-100 placeholder-stone-400 focus:outline-none focus:border-primary transition-colors text-base resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary inline-flex items-center gap-2 disabled:opacity-50"
              >
                {status === "sending" ? "Enviando..." : "Enviar mensaje"}
                <FaArrowRight className="text-sm" />
              </button>
            </div>

            {status === "success" && (
              <p className="text-sm text-green-600 dark:text-green-400">
                Mensaje enviado. Gracias por escribir 🙌
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-600 dark:text-red-400">
                No se pudo enviar. Probá de nuevo o escribime por email directo.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
