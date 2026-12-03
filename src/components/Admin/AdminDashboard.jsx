import { useContent } from "../../context/ContentContext";
import { motion } from "framer-motion";
import {
  FaUser, FaCode, FaProjectDiagram, FaMoon,
  FaBookOpen, FaClock, FaGlobe, FaArrowRight,
} from "react-icons/fa";

const STAT_CARDS = [
  { key: "skills", label: "Tecnologías", icon: FaCode, path: "tecnologia", getCount: (c) => c.tecnologia?.items?.length || 0 },
  { key: "projects", label: "Proyectos", icon: FaProjectDiagram, path: "projects", getCount: (c) => c.projects?.length || 0 },
  { key: "lunify", label: "Lunify", icon: FaMoon, path: "lunify", getCount: (c) => c.lunify?.caracteristicas?.length || 0, suffix: "características" },
  { key: "diario", label: "Diario", icon: FaBookOpen, path: "diario", getCount: (c) => c.diario?.entradas?.length || 0, suffix: "entradas" },
];

const QUICK_ACTIONS = [
  { label: "Editar perfil", icon: FaUser, path: "perfil" },
  { label: "Editar inicio", icon: FaGlobe, path: "hero" },
  { label: "Editar Lunify", icon: FaMoon, path: "lunify" },
  { label: "Editar Ahora", icon: FaClock, path: "currently" },
];

export default function AdminDashboard({ onNavigate }) {
  const { content } = useContent();

  const totalPalabras = JSON.stringify(content).split(/\s+/).length;
  const totalSecciones = Object.keys(content).length;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden border border-[#292524] bg-gradient-to-br from-[#C2410C]/15 via-[#EA580C]/5 to-transparent p-6 md:p-8"
      >
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#C2410C]/10 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EA580C]/10 border border-[#EA580C]/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#EA580C]">
              Sesión activa
            </span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-2 text-stone-100">
            Hola, {content.perfil?.nombre || "José Andrés"}
            <span className="text-[#EA580C]">.</span>
          </h1>
          <p className="text-sm text-stone-400 max-w-2xl leading-relaxed">
            Este es el panel privado de tu espacio personal. Todo lo que edites acá se refleja en vivo en el sitio y podés exportarlo para llevarlo a producción.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div>
        <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-4">
          Contenido del sitio
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {STAT_CARDS.map((card, i) => {
            const Icon = card.icon;
            const count = card.getCount(content);
            return (
              <motion.button
                key={card.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                onClick={() => onNavigate(card.path)}
                className="group relative p-4 md:p-5 rounded-2xl bg-[#1C1917] border border-[#292524] hover:border-[#EA580C]/50 text-left transition-all"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EA580C]/10 text-[#EA580C] mb-3">
                  <Icon className="text-sm" />
                </div>
                <p className="font-serif text-2xl md:text-3xl font-light text-stone-100 mb-0.5">
                  {count}
                </p>
                <p className="text-[11px] text-stone-500">
                  {card.suffix ? `${card.suffix}` : card.label}
                </p>
                <FaArrowRight className="absolute top-4 right-4 text-xs text-stone-600 opacity-0 group-hover:opacity-100 group-hover:text-[#EA580C] transition-all" />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Quick actions + status */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 rounded-2xl bg-[#1C1917] border border-[#292524]"
        >
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-4">
            Accesos rápidos
          </h3>
          <div className="space-y-1">
            {QUICK_ACTIONS.map((a) => {
              const Icon = a.icon;
              return (
                <button
                  key={a.path}
                  onClick={() => onNavigate(a.path)}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#292524] text-sm text-stone-300 hover:text-[#EA580C] flex items-center gap-3 transition-colors min-h-[44px] group"
                >
                  <Icon className="text-xs text-stone-500 group-hover:text-[#EA580C] transition-colors" />
                  <span className="flex-1">{a.label}</span>
                  <FaArrowRight className="text-[10px] text-stone-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })}
            <a
              href="/"
              className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#292524] text-sm text-stone-300 hover:text-[#EA580C] flex items-center gap-3 transition-colors min-h-[44px] group"
            >
              <FaGlobe className="text-xs text-stone-500 group-hover:text-[#EA580C] transition-colors" />
              <span className="flex-1">Ver sitio en vivo</span>
              <FaArrowRight className="text-[10px] text-stone-700 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-5 rounded-2xl bg-[#1C1917] border border-[#292524]"
        >
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-4">
            Estado del contenido
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Secciones</span>
              <span className="font-mono text-stone-100">{totalSecciones}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Palabras totales</span>
              <span className="font-mono text-stone-100">~{totalPalabras.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Guardado</span>
              <span className="text-green-500 flex items-center gap-1.5 font-mono text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                localStorage
              </span>
            </div>
            <div className="pt-3 mt-3 border-t border-[#292524]">
              <p className="text-[11px] text-stone-500 leading-relaxed">
                <span className="text-stone-400">Tip:</span> usá el buscador (arriba) para encontrar cualquier campo del sitio.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
