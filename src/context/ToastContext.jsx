import { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext();

const ICONS = {
  success: { Icon: FaCheckCircle, color: "text-green-400", bg: "from-green-500/20 to-emerald-500/20 border-green-500/30" },
  error: { Icon: FaExclamationCircle, color: "text-red-400", bg: "from-red-500/20 to-rose-500/20 border-red-500/30" },
  info: { Icon: FaInfoCircle, color: "text-blue-400", bg: "from-blue-500/20 to-cyan-500/20 border-blue-500/30" },
};

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback((message, type = "success", duration = 3000) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    if (duration > 0) setTimeout(() => remove(id), duration);
    return id;
  }, [remove]);

  return (
    <ToastContext.Provider value={{ toast, remove }}>
      {children}
      <div className="fixed top-20 right-4 z-[300] flex flex-col gap-2 pointer-events-none max-w-[90vw]">
        <AnimatePresence>
          {toasts.map((t) => {
            const { Icon, color, bg } = ICONS[t.type] || ICONS.info;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r ${bg} bg-light-card/95 dark:bg-dark-card/95 backdrop-blur-xl border shadow-2xl`}
              >
                <Icon className={`${color} text-lg shrink-0`} />
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100 flex-1">
                  {t.message}
                </span>
                <button
                  onClick={() => remove(t.id)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors shrink-0"
                  aria-label="Cerrar"
                >
                  <FaTimes className="text-xs" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
