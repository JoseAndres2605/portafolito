import { motion } from "framer-motion";
import { FaHome, FaArrowLeft } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function NotFound() {
  const { content } = useContent();
  const p = content.perfil;

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-light-bg dark:bg-dark-bg relative overflow-hidden">
      {/* Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/20 blur-[100px]" />

      <div className="max-w-2xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="text-[120px] md:text-[180px] font-black leading-none bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-transparent select-none"
        >
          404
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold mb-3 mt-4"
        >
          Página no encontrada
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto"
        >
          La URL que buscás no existe (o fue movida). Pero hey, ya que estás acá, volvé al inicio y mirá mis proyectos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a href="/" className="btn-primary flex items-center gap-2">
            <FaHome /> Volver al inicio
          </a>
          <a
            href="/#projects"
            className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all flex items-center gap-2"
          >
            <FaArrowLeft /> Ver proyectos
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xs text-slate-500 mt-12"
        >
          © {new Date().getFullYear()} {p?.nombreCompleto || "Portfolio"}
        </motion.p>
      </div>
    </div>
  );
}
