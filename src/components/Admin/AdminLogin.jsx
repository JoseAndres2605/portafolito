import { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import { loginAdmin } from "../../config/admin";

export default function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginAdmin(password)) {
      onSuccess();
    } else {
      setError("Contraseña incorrecta");
      setAttempts((a) => a + 1);
      setPassword("");
      setTimeout(() => setError(""), 2500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141210] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="mb-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EA580C] mb-4">
            Panel privado
          </p>
          <h1 className="font-serif text-4xl font-light tracking-tight text-stone-100 mb-2">
            José Andrés<span className="text-[#EA580C]">.</span>
          </h1>
          <p className="text-sm text-stone-400">
            Ingresá la contraseña para editar tu espacio.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="admin-password" className="block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className="w-full px-0 py-3 pr-10 bg-transparent border-0 border-b border-stone-700 text-stone-100 text-base placeholder-stone-600 focus:outline-none focus:border-[#EA580C] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-stone-500 hover:text-stone-300 transition-colors"
                aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {show ? <FaEyeSlash className="text-sm" /> : <FaEye className="text-sm" />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[#EA580C] text-sm"
            >
              {error} {attempts > 2 && `(${attempts} intentos)`}
            </motion.p>
          )}

          <button
            type="submit"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C2410C] hover:bg-[#EA580C] text-white font-medium transition-all"
          >
            Entrar
            <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>

        <p className="mt-10">
          <a href="/" className="text-xs text-stone-500 hover:text-[#EA580C] transition-colors">
            ← Volver al sitio
          </a>
        </p>
      </motion.div>
    </div>
  );
}
