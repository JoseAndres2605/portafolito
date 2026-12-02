import { useState, useMemo } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useContent } from "../../context/ContentContext";

function flatten(obj, prefix = "", results = []) {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      flatten(v, path, results);
    } else if (Array.isArray(v)) {
      v.forEach((item, idx) => {
        if (item && typeof item === "object") {
          flatten(item, `${path}[${idx}]`, results);
        } else if (typeof item === "string") {
          results.push({ path: `${path}[${idx}]`, value: item });
        }
      });
    } else if (typeof v === "string") {
      results.push({ path, value: v });
    }
  }
  return results;
}

export default function AdminSearch({ onNavigate, onClose }) {
  const { content } = useContent();
  const [query, setQuery] = useState("");

  const allItems = useMemo(() => flatten(content), [content]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return allItems
      .filter((item) => item.value.toLowerCase().includes(q) || item.path.toLowerCase().includes(q))
      .slice(0, 30);
  }, [query, allItems]);

  const navigateToPath = (path) => {
    // Extraer sección del path: "projects[0].title" → "projects"
    const section = path.split(/[.\[]/)[0];
    onNavigate(section);
    onClose();
  };

  const highlight = (text) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === query.toLowerCase()
        ? <mark key={i} className="bg-indigo-500/40 text-white rounded px-0.5">{p}</mark>
        : p
    );
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 focus-within:border-indigo-500 transition-colors">
        <FaSearch className="text-slate-400 text-sm" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar en todo el contenido..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500"
        />
        <button onClick={onClose} className="text-slate-400 hover:text-white p-1 min-w-[32px] min-h-[32px] flex items-center justify-center">
          <FaTimes className="text-xs" />
        </button>
      </div>

      {query && (
        <div className="absolute top-full mt-2 left-0 right-0 max-h-[60vh] overflow-y-auto rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-slate-500 text-center">Sin resultados para "{query}"</p>
          ) : (
            <div className="p-2">
              {results.map((r, i) => (
                <button
                  key={i}
                  onClick={() => navigateToPath(r.path)}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <p className="text-[10px] font-mono text-indigo-400 mb-0.5 truncate">{r.path}</p>
                  <p className="text-sm text-slate-300 truncate">{highlight(r.value)}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
