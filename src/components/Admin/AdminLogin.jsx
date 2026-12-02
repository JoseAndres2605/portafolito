import { useState } from "react";
import { motion } from "framer-motion";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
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
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
            <FaLock className="text-white text-2xl" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Panel Admin</h1>
          <p className="text-sm text-slate-400">Ingresá tu contraseña para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              autoFocus
              className="w-full px-4 py-3 pr-12 rounded-xl bg-slate-900 border border-slate-800 text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
              aria-label="Mostrar/ocultar"
            >
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-red-400 text-sm text-center"
            >
              {error} {attempts > 2 && `(${attempts} intentos)`}
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium transition-all"
          >
            Ingresar
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          <a href="/" className="hover:text-indigo-400 transition-colors">← Volver al sitio</a>
        </p>
      </motion.div>
    </div>
  );
}
