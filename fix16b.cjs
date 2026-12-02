// fix16b.cjs — Reconstruye AdminPanel.jsx LIMPIO (sin duplicados)
const fs = require("fs");
const ok = (m) => console.log(`\x1b[32m  ✓ ${m}\x1b[0m`);

const content = `import { useState, useEffect } from "react";
import {
  FaSignOutAlt, FaBars, FaTimes, FaChevronDown, FaSearch,
} from "react-icons/fa";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";
import AdminSearch from "./AdminSearch";
import { isAdminLoggedIn, logoutAdmin } from "../../config/admin";
import { useContent } from "../../context/ContentContext";
import { useToast } from "../../context/ToastContext";

const SECTIONS = [
  { key: "_dashboard", label: "Dashboard", emoji: "🏠" },
  { key: "perfil", label: "Perfil", emoji: "👤" },
  { key: "hero", label: "Hero", emoji: "🏠" },
  { key: "about", label: "About", emoji: "📖" },
  { key: "stats", label: "Stats", emoji: "📊" },
  { key: "skills", label: "Skills", emoji: "⚙️" },
  { key: "marquee", label: "Marquee", emoji: "🎞️" },
  { key: "projects", label: "Projects", emoji: "🚀" },
  { key: "experience", label: "Experience", emoji: "💼" },
  { key: "currently", label: "Currently", emoji: "🎯" },
  { key: "testimonials", label: "Testimonials", emoji: "💬" },
  { key: "contact", label: "Contact", emoji: "📧" },
  { key: "footer", label: "Footer", emoji: "🔗" },
  { key: "seo", label: "SEO", emoji: "🌐" },
];

const inp = "w-full px-3 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:border-indigo-500 focus:outline-none transition-colors";
const lbl = "block text-xs font-medium text-slate-400 mb-1.5";

function Field({ label, value, onChange, textarea, rows = 3, type = "text" }) {
  return (
    <div className="mb-3">
      <label className={lbl}>{label}</label>
      {textarea ? (
        <textarea rows={rows} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inp} />
      ) : (
        <input type={type} value={value ?? ""} onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)} className={inp} />
      )}
    </div>
  );
}

function ObjEditor({ obj, pathPrefix, fields }) {
  const { update } = useContent();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {fields.map((f) => (
        <Field key={f.key} label={f.label} value={obj[f.key]}
          onChange={(v) => update(\`\${pathPrefix}.\${f.key}\`, v)}
          textarea={f.textarea} rows={f.rows} type={f.type} />
      ))}
    </div>
  );
}

function ArrayEditor({ array, pathPrefix, fields, itemLabel = "Item" }) {
  const { update } = useContent();
  const [openIdx, setOpenIdx] = useState(-1);
  const setItem = (idx, key, val) => update(pathPrefix, array.map((it, i) => i === idx ? { ...it, [key]: val } : it));
  const remove = (idx) => update(pathPrefix, array.filter((_, i) => i !== idx));
  const add = () => {
    const empty = {};
    fields.forEach((f) => (empty[f.key] = f.type === "number" ? 0 : ""));
    update(pathPrefix, [...array, empty]);
    setOpenIdx(array.length);
  };
  const moveUp = (idx) => {
    if (idx === 0) return;
    const next = [...array];
    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
    update(pathPrefix, next);
  };

  return (
    <div className="space-y-3">
      {array.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="rounded-xl bg-slate-800/50 border border-slate-700 overflow-hidden">
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between p-3 md:p-4 text-left"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="text-[10px] font-bold text-indigo-400 shrink-0">#{idx + 1}</span>
                <span className="text-sm text-white truncate">
                  {item.title || item.name || item.label || item.role || \`\${itemLabel} \${idx + 1}\`}
                </span>
              </div>
              <FaChevronDown className={\`text-slate-400 text-xs transition-transform shrink-0 ml-2 \${isOpen ? "rotate-180" : ""}\`} />
            </button>
            {isOpen && (
              <div className="p-3 md:p-4 border-t border-slate-700">
                <div className="flex gap-2 mb-3">
                  <button onClick={() => moveUp(idx)} disabled={idx === 0}
                    className="flex-1 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white text-xs font-medium">↑ Subir</button>
                  <button onClick={() => remove(idx)}
                    className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-medium">Borrar</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {fields.map((f) => (
                    <Field key={f.key} label={f.label} value={item[f.key]}
                      onChange={(v) => setItem(idx, f.key, v)}
                      textarea={f.textarea} rows={f.rows} type={f.type} />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
      <button onClick={add}
        className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm">
        + Agregar {itemLabel}
      </button>
    </div>
  );
}

function StringArrayEditor({ array, pathPrefix, label }) {
  const { update } = useContent();
  return (
    <div className="mb-3">
      <label className={lbl}>{label}</label>
      {array.map((v, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <input value={v} onChange={(e) => { const next = [...array]; next[i] = e.target.value; update(pathPrefix, next); }} className={inp} />
          <button onClick={() => update(pathPrefix, array.filter((_, idx) => idx !== i))} className="px-3 rounded-lg bg-red-600 text-white text-xs min-w-[44px] min-h-[44px]">✕</button>
        </div>
      ))}
      <button onClick={() => update(pathPrefix, [...array, ""])} className="text-xs px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white">+ Agregar</button>
    </div>
  );
}

function SectionBody({ section }) {
  const { content } = useContent();
  const data = content[section];

  if (section === "perfil") return <ObjEditor obj={data} pathPrefix="perfil" fields={[
    { key: "nombre", label: "Nombre corto" },
    { key: "nombreCompleto", label: "Nombre completo" },
    { key: "rol", label: "Rol" },
    { key: "ubicacion", label: "Ubicación" },
    { key: "github", label: "GitHub (usuario)" },
    { key: "linkedin", label: "LinkedIn (handle)" },
    { key: "email", label: "Email", type: "email" },
    { key: "bio", label: "Bio corta", textarea: true, rows: 2 },
  ]} />;

  if (section === "hero") return (
    <>
      <ObjEditor obj={data} pathPrefix="hero" fields={[
        { key: "greeting", label: "Saludo (ES)" },
        { key: "greetingEn", label: "Greeting (EN)" },
        { key: "projectsBtn", label: "Botón proyectos (ES)" },
        { key: "contactBtn", label: "Botón contacto (ES)" },
        { key: "projectsBtnEn", label: "Projects btn (EN)" },
        { key: "contactBtnEn", label: "Contact btn (EN)" },
        { key: "bioEn", label: "Bio (EN)", textarea: true, rows: 2 },
      ]} />
      <div className="my-4 border-t border-slate-700 pt-4">
        <StringArrayEditor array={data.roles} pathPrefix="hero.roles" label="Roles animados (ES)" />
        <StringArrayEditor array={data.rolesEn} pathPrefix="hero.rolesEn" label="Roles animados (EN)" />
      </div>
    </>
  );

  if (section === "about") return (
    <>
      <ObjEditor obj={data} pathPrefix="about" fields={[
        { key: "title", label: "Título" },
        { key: "subtitle", label: "Subtítulo" },
      ]} />
      <StringArrayEditor array={data.paragraphs} pathPrefix="about.paragraphs" label="Párrafos" />
      <div className="mt-4">
        <h4 className="text-sm font-bold text-indigo-400 mb-2">Highlights</h4>
        <ArrayEditor array={data.highlights} pathPrefix="about.highlights" itemLabel="Highlight" fields={[
          { key: "title", label: "Título" },
          { key: "desc", label: "Descripción" },
          { key: "icon", label: "Icono" },
        ]} />
      </div>
    </>
  );

  if (section === "stats") return <ArrayEditor array={data} pathPrefix="stats" itemLabel="Stat" fields={[
    { key: "label", label: "Label" },
    { key: "value", label: "Valor", type: "number" },
    { key: "suffix", label: "Sufijo" },
    { key: "icon", label: "Icono" },
  ]} />;

  if (section === "skills" || section === "marquee") return <ArrayEditor array={data} pathPrefix={section} itemLabel="Tech" fields={[
    { key: "name", label: "Nombre" },
    { key: "icon", label: "Icono" },
    { key: "color", label: "Color (hex)" },
  ]} />;

  if (section === "projects") return <ArrayEditor array={data} pathPrefix="projects" itemLabel="Proyecto" fields={[
    { key: "title", label: "Título" },
    { key: "desc", label: "Descripción", textarea: true, rows: 2 },
    { key: "category", label: "Categoría" },
    { key: "image", label: "URL imagen" },
    { key: "github", label: "GitHub URL" },
    { key: "demo", label: "Demo URL" },
  ]} />;

  if (section === "experience") return <ArrayEditor array={data} pathPrefix="experience" itemLabel="Item" fields={[
    { key: "type", label: "Tipo (work/edu)" },
    { key: "title", label: "Título" },
    { key: "company", label: "Empresa" },
    { key: "period", label: "Período" },
    { key: "desc", label: "Descripción", textarea: true, rows: 2 },
  ]} />;

  if (section === "currently") return (
    <>
      <ObjEditor obj={data} pathPrefix="currently" fields={[
        { key: "title", label: "Título" },
        { key: "subtitle", label: "Subtítulo" },
      ]} />
      <div className="mt-4">
        <h4 className="text-sm font-bold text-indigo-400 mb-2">Items</h4>
        <ArrayEditor array={data.items} pathPrefix="currently.items" itemLabel="Item" fields={[
          { key: "label", label: "Label" },
          { key: "value", label: "Valor" },
          { key: "emoji", label: "Emoji" },
        ]} />
      </div>
    </>
  );

  if (section === "testimonials") return <ArrayEditor array={data} pathPrefix="testimonials" itemLabel="Testimonio" fields={[
    { key: "name", label: "Nombre" },
    { key: "role", label: "Rol" },
    { key: "text", label: "Texto", textarea: true, rows: 3 },
    { key: "rating", label: "Rating", type: "number" },
  ]} />;

  if (section === "contact") return <ObjEditor obj={data} pathPrefix="contact" fields={[
    { key: "title", label: "Título" },
    { key: "subtitle", label: "Subtítulo" },
    { key: "heading", label: "Heading interior" },
    { key: "description", label: "Descripción", textarea: true, rows: 3 },
  ]} />;

  if (section === "footer") return <ObjEditor obj={data} pathPrefix="footer" fields={[
    { key: "tagline", label: "Tagline" },
    { key: "taglineEnd", label: "Tagline final" },
    { key: "credit", label: "Crédito" },
    { key: "creditUrl", label: "Crédito URL" },
  ]} />;

  if (section === "seo") return <ObjEditor obj={data} pathPrefix="seo" fields={[
    { key: "title", label: "Título SEO" },
    { key: "description", label: "Descripción SEO", textarea: true, rows: 2 },
    { key: "siteUrl", label: "URL del sitio" },
  ]} />;

  return null;
}

export default function AdminPanel() {
  const { exportJSON, reset, importJSON } = useContent();
  const { toast } = useToast();
  const [authed, setAuthed] = useState(() => isAdminLoggedIn());
  const [active, setActive] = useState("_dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    if (authed) setAuthed(true);
  }, []);

  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;

  const handleExport = () => {
    exportJSON();
    toast("Contenido exportado", "success");
  };

  const handleReset = () => {
    if (confirm("¿Resetear TODO?")) {
      reset();
      toast("Contenido reseteado", "info");
    }
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const success = importJSON(ev.target.result);
      toast(success ? "Contenido importado" : "JSON inválido", success ? "success" : "error");
    };
    reader.readAsText(file);
  };

  const currentSection = SECTIONS.find((s) => s.key === active);

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20 md:pb-0">
      <div className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-3 md:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={() => setShowSearch(true)} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Buscar">
              <FaSearch className="text-sm" />
            </button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 rounded-lg bg-slate-800 min-w-[44px] min-h-[44px] flex items-center justify-center">
              {mobileMenu ? <FaTimes /> : <FaBars />}
            </button>
            <div className="min-w-0">
              <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent truncate">Admin</h1>
              <p className="text-[10px] md:text-xs text-slate-400 truncate">Cambios en vivo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className="hidden sm:block px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs md:text-sm min-h-[44px]">Ver sitio</a>
            <button onClick={handleExport} className="hidden sm:block px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs md:text-sm min-h-[44px]">⬇</button>
            <label className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs md:text-sm cursor-pointer min-h-[44px]">
              ⬆
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={() => { logoutAdmin(); setAuthed(false); }} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 min-w-[44px] min-h-[44px] flex items-center justify-center">
              <FaSignOutAlt />
            </button>
          </div>
        </div>

        <div className="md:hidden overflow-x-auto px-3 pb-2 scrollbar-hide">
          <div className="flex gap-2 min-w-max">
            {SECTIONS.map((s) => (
              <button key={s.key} onClick={() => setActive(s.key)}
                className={\`px-3 py-2 rounded-lg text-xs whitespace-nowrap min-h-[40px] transition-colors \${active === s.key ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400"}\`}>
                {s.emoji} {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSearch && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={() => setShowSearch(false)}>
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <AdminSearch onNavigate={setActive} onClose={() => setShowSearch(false)} />
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-6 grid md:grid-cols-4 gap-4 md:gap-6">
        <nav className="hidden md:block md:col-span-1 space-y-1">
          {SECTIONS.map((s) => (
            <button key={s.key} onClick={() => setActive(s.key)}
              className={\`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors \${active === s.key ? "bg-indigo-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}\`}>
              <span className="mr-2">{s.emoji}</span>{s.label}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-slate-800 space-y-2">
            <a href="/" className="block px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-center">Ver sitio</a>
            <button onClick={handleExport} className="w-full px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm">⬇ Exportar JSON</button>
            <label className="block px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm text-center cursor-pointer">
              ⬆ Importar
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button onClick={handleReset} className="w-full px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm">↺ Reset</button>
          </div>
        </nav>

        <div className="md:col-span-3 p-4 md:p-6 rounded-2xl bg-slate-900 border border-slate-800">
          {active === "_dashboard" ? (
            <AdminDashboard onNavigate={setActive} />
          ) : (
            <>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl md:text-2xl">{currentSection?.emoji}</span>
                <h2 className="text-lg md:text-xl font-bold text-indigo-400">{currentSection?.label}</h2>
              </div>
              <SectionBody section={active} />
              <div className="mt-8 pt-6 border-t border-slate-800">
                <p className="text-xs text-slate-500 mb-2">💡 Para producción:</p>
                <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
                  <li>Exportar JSON</li>
                  <li>Reemplazar <code className="text-indigo-400">src/data/content.json</code></li>
                  <li><code className="text-indigo-400">git add . && git commit && git push</code></li>
                </ol>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 z-40" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="flex items-center justify-around px-3 py-2">
          <button onClick={handleExport} className="flex flex-col items-center gap-0.5 py-2 px-3 text-xs text-slate-300 min-h-[52px]">
            <span className="text-lg">⬇</span>
            <span className="text-[9px]">Exportar</span>
          </button>
          <label className="flex flex-col items-center gap-0.5 py-2 px-3 text-xs text-slate-300 min-h-[52px] cursor-pointer">
            <span className="text-lg">⬆</span>
            <span className="text-[9px]">Importar</span>
            <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
          </label>
          <button onClick={handleReset} className="flex flex-col items-center gap-0.5 py-2 px-3 text-xs text-slate-300 min-h-[52px]">
            <span className="text-lg">↺</span>
            <span className="text-[9px]">Reset</span>
          </button>
          <a href="/" className="flex flex-col items-center gap-0.5 py-2 px-3 text-xs text-slate-300 min-h-[52px]">
            <span className="text-lg">👁</span>
            <span className="text-[9px]">Ver sitio</span>
          </a>
        </div>
      </div>
    </div>
  );
}
`;

fs.writeFileSync("src/components/Admin/AdminPanel.jsx", content, "utf8");
ok("src/components/Admin/AdminPanel.jsx reconstruido limpio");
console.log("");
console.log("\x1b[32m============================================\x1b[0m");
console.log("\x1b[32m  ✅  AdminPanel.jsx reconstruido\x1b[0m");
console.log("\x1b[32m============================================\x1b[0m");
console.log("");
console.log("Ahora corré:");
console.log("  npm run dev");