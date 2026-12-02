import { useContent } from "../../context/ContentContext";
import {
  FaUser, FaCode, FaProjectDiagram, FaBriefcase,
  FaQuoteRight, FaThLarge, FaGlobe, FaRocket,
} from "react-icons/fa";
import { motion } from "framer-motion";

const STAT_CARDS = [
  { key: "skills", label: "Skills", icon: FaCode, color: "from-blue-500 to-cyan-500", path: "skills" },
  { key: "projects", label: "Proyectos", icon: FaProjectDiagram, color: "from-purple-500 to-pink-500", path: "projects" },
  { key: "experience", label: "Experiencia", icon: FaBriefcase, color: "from-emerald-500 to-teal-500", path: "experience" },
  { key: "testimonials", label: "Testimonios", icon: FaQuoteRight, color: "from-amber-500 to-orange-500", path: "testimonials" },
];

export default function AdminDashboard({ onNavigate }) {
  const { content } = useContent();

  const totalWords = JSON.stringify(content).split(/\s+/).length;
  const totalSections = Object.keys(content).length;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden border border-slate-700 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-transparent p-6 md:p-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Sistema en línea</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            Hola, <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{content.perfil.nombre}</span> 👋
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl">
            Editá todo el contenido de tu portafolio desde acá. Los cambios se reflejan en vivo y podés exportarlos para producción.
          </p>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {STAT_CARDS.map((card, i) => {
          const Icon = card.icon;
          const count = content[card.key]?.length || 0;
          return (
            <motion.button
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              onClick={() => onNavigate(card.path)}
              className="group relative p-4 md:p-5 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 text-left transition-all hover:-translate-y-1"
            >
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} mb-3 shadow-lg`}>
                <Icon className="text-white" />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-white mb-0.5">{count}</p>
              <p className="text-xs md:text-sm text-slate-400">{card.label}</p>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">
                →
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Quick actions + Info */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800"
        >
          <h3 className="font-bold text-sm text-slate-300 mb-3 flex items-center gap-2">
            <FaRocket className="text-indigo-400" /> Accesos rápidos
          </h3>
          <div className="space-y-2">
            <button onClick={() => onNavigate("perfil")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaUser className="text-indigo-400 text-xs" /> Editar perfil
            </button>
            <button onClick={() => onNavigate("hero")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaThLarge className="text-indigo-400 text-xs" /> Editar hero
            </button>
            <button onClick={() => onNavigate("seo")} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaGlobe className="text-indigo-400 text-xs" /> Editar SEO
            </button>
            <a href="/" className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-sm text-slate-300 flex items-center gap-2 transition-colors min-h-[44px]">
              <FaRocket className="text-indigo-400 text-xs" /> Ver sitio en vivo
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-5 rounded-2xl bg-slate-900 border border-slate-800"
        >
          <h3 className="font-bold text-sm text-slate-300 mb-3 flex items-center gap-2">
            <FaGlobe className="text-purple-400" /> Estado del contenido
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Secciones</span>
              <span className="font-mono text-white">{totalSections}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Palabras totales</span>
              <span className="font-mono text-white">~{totalWords.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Guardado</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> localStorage
              </span>
            </div>
            <div className="pt-3 border-t border-slate-800">
              <p className="text-[11px] text-slate-500 leading-relaxed">
                💡 Tip: usá <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">Ctrl+F</kbd> en el buscador del panel para encontrar cualquier campo.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
