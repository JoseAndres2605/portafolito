import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from "react-icons/fa";

const CONTACT_INFO = {
  email: "tu@email.com",
  github: "https://github.com/joseandresdev",
  linkedin: "https://linkedin.com/in/joseandresdev",
};

const EMAILJS = {
  SERVICE_ID: "TU_SERVICE_ID",
  TEMPLATE_ID: "TU_TEMPLATE_ID",
  PUBLIC_KEY: "TU_PUBLIC_KEY",
};

export default function Contact() {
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
        setTimeout(() => setStatus("idle"), 4000);
      })
      .catch(() => {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      });
  };

  return (
    <section id="contact" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Contacto
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        ¿Tenés un proyecto en mente? ¡Hablemos!
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-4">Hablemos</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Estoy disponible para proyectos freelance, colaboraciones o simplemente para charlar sobre tech. Respondo en menos de 24hs.
          </p>

          <div className="space-y-4">
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="text-sm font-medium">{CONTACT_INFO.email}</p>
              </div>
            </a>

            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaGithub />
              </div>
              <div>
                <p className="text-xs text-slate-500">GitHub</p>
                <p className="text-sm font-medium">Ver repositorios</p>
              </div>
            </a>

            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <FaLinkedin />
              </div>
              <div>
                <p className="text-xs text-slate-500">LinkedIn</p>
                <p className="text-sm font-medium">Conectemos</p>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            type="text"
            name="from_name"
            placeholder="Tu nombre"
            value={form.from_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <input
            type="email"
            name="from_email"
            placeholder="Tu email"
            value={form.from_email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
          <textarea
            name="message"
            placeholder="Tu mensaje"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
          <button type="submit" disabled={status === "sending"} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
            <FaPaperPlane />
            {status === "sending" ? "Enviando..." : "Enviar mensaje"}
          </button>

          {status === "success" && <p className="text-green-500 text-sm text-center">¡Mensaje enviado! Gracias 🙌</p>}
          {status === "error" && <p className="text-red-500 text-sm text-center">Error al enviar. Escribime por email directo.</p>}
        </motion.form>
      </div>
    </section>
  );
}
