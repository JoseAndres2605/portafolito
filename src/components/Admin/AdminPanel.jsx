import { useState, useEffect } from "react";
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
  { key: "_dashboard", label: "Dashboard", emoji: "◆" },
  { key: "perfil", label: "Perfil", emoji: "👤" },
  { key: "hero", label: "Inicio (Hero)", emoji: "🏠" },
  { key: "about", label: "Sobre mí", emoji: "📖" },
  { key: "lunify", label: "Lunify", emoji: "🌙" },
  { key: "projects", label: "Proyectos", emoji: "🚀" },
  { key: "tecnologia", label: "Tecnología", emoji: "💻" },
  { key: "diario", label: "Diario", emoji: "📔" },
  { key: "currently", label: "Ahora", emoji: "🕐" },
  { key: "contact", label: "Contacto", emoji: "✉️" },
  { key: "footer", label: "Footer", emoji: "▪" },
  { key: "seo", label: "SEO", emoji: "🌐" },
];

const inp = "w-full px-3 py-2.5 rounded-lg bg-[#0F0D0B] border border-[#292524] text-stone-100 text-sm focus:border-[#EA580C] focus:outline-none transition-colors placeholder-stone-600";
const lbl = "block font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-1.5";

function Field({ label, value, onChange, textarea, rows = 3, type = "text" }) {
  return (
    <div className="mb-3">
      <label className={lbl}>{label}</label>
      {textarea ? (
        <textarea
          rows={rows}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={inp}
        />
      ) : (
        <input
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)}
          className={inp}
        />
      )}
    </div>
  );
}

function ObjEditor({ obj, pathPrefix, fields }) {
  const { update } = useContent();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {fields.map((f) => (
        <Field
          key={f.key}
          label={f.label}
          value={obj?.[f.key]}
          onChange={(v) => update(`${pathPrefix}.${f.key}`, v)}
          textarea={f.textarea}
          rows={f.rows}
          type={f.type}
        />
      ))}
    </div>
  );
}

function ArrayEditor({ array, pathPrefix, fields, itemLabel = "Item" }) {
  const { update } = useContent();
  const [openIdx, setOpenIdx] = useState(-1);
  const setItem = (idx, key, val) =>
    update(pathPrefix, array.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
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
          <div key={idx} className="rounded-xl bg-[#0F0D0B] border border-[#292524] overflow-hidden">
            <button
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between p-3 md:p-4 text-left hover:bg-[#1C1917]/50 transition-colors"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="font-mono text-[10px] font-bold text-[#EA580C] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-stone-200 truncate">
                  {item.title || item.name || item.titulo || item.nombre || item.label || `${itemLabel} ${idx + 1}`}
                </span>
              </div>
              <FaChevronDown
                className={`text-stone-500 text-xs transition-transform shrink-0 ml-2 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <div className="p-3 md:p-4 border-t border-[#292524]">
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="flex-1 py-2 rounded-lg bg-[#292524] hover:bg-[#3A3836] disabled:opacity-30 text-stone-300 text-xs font-medium transition-colors"
                  >
                    ↑ Subir
                  </button>
                  <button
                    onClick={() => remove(idx)}
                    className="flex-1 py-2 rounded-lg bg-red-900/40 hover:bg-red-800/60 text-red-200 text-xs font-medium transition-colors"
                  >
                    Borrar
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {fields.map((f) => (
                    <Field
                      key={f.key}
                      label={f.label}
                      value={item[f.key]}
                      onChange={(v) => setItem(idx, f.key, v)}
                      textarea={f.textarea}
                      rows={f.rows}
                      type={f.type}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
      <button
        onClick={add}
        className="w-full py-3 rounded-xl bg-[#C2410C] hover:bg-[#EA580C] text-white font-medium text-sm transition-colors"
      >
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
          <input
            value={v}
            onChange={(e) => {
              const next = [...array];
              next[i] = e.target.value;
              update(pathPrefix, next);
            }}
            className={inp}
          />
          <button
            onClick={() => update(pathPrefix, array.filter((_, idx) => idx !== i))}
            className="px-3 rounded-lg bg-red-900/40 hover:bg-red-800/60 text-red-200 text-xs min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors"
          >
            ✕
          </button>
        </div>
      ))}
      <button
        onClick={() => update(pathPrefix, [...array, ""])}
        className="text-xs px-3 py-2 rounded-lg bg-[#292524] hover:bg-[#3A3836] text-stone-300 transition-colors"
      >
        + Agregar
      </button>
    </div>
  );
}

function SectionBody({ section }) {
  const { content } = useContent();
  const data = content[section];

  if (section === "perfil") return (
    <ObjEditor obj={data} pathPrefix="perfil" fields={[
      { key: "nombre", label: "Nombre corto" },
      { key: "nombreCompleto", label: "Nombre completo" },
      { key: "rol", label: "Rol / Tagline" },
      { key: "ubicacion", label: "Ubicación" },
      { key: "github", label: "GitHub (usuario)" },
      { key: "linkedin", label: "LinkedIn (handle)" },
      { key: "email", label: "Email", type: "email" },
      { key: "bio", label: "Bio corta", textarea: true, rows: 2 },
    ]} />
  );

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
      <div className="my-4 border-t border-[#292524] pt-4">
        <StringArrayEditor array={data.roles || []} pathPrefix="hero.roles" label="Roles animados (ES)" />
        <StringArrayEditor array={data.rolesEn || []} pathPrefix="hero.rolesEn" label="Roles animados (EN)" />
      </div>
    </>
  );

  if (section === "about") return (
    <>
      <ObjEditor obj={data} pathPrefix="about" fields={[
        { key: "title", label: "Título" },
        { key: "subtitle", label: "Subtítulo" },
        { key: "iniciales", label: "Iniciales (placeholder foto)" },
        { key: "foto", label: "URL foto (vacío = placeholder)" },
      ]} />
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Historia
        </h4>
        <StringArrayEditor array={data.paragraphs || []} pathPrefix="about.paragraphs" label="Párrafos" />
      </div>
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Intereses
        </h4>
        <ArrayEditor array={data.intereses || []} pathPrefix="about.intereses" itemLabel="Interés" fields={[
          { key: "titulo", label: "Título" },
          { key: "descripcion", label: "Descripción", textarea: true, rows: 2 },
          { key: "icono", label: "Icono (FaCode, FaMusic...)" },
        ]} />
      </div>
    </>
  );

  if (section === "lunify") return (
    <>
      <ObjEditor obj={data} pathPrefix="lunify" fields={[
        { key: "titulo", label: "Título" },
        { key: "subtitulo", label: "Subtítulo" },
        { key: "descripcion", label: "Descripción", textarea: true, rows: 3 },
        { key: "estado", label: "Estado" },
      ]} />
      <div className="my-4 border-t border-[#292524] pt-4">
        <StringArrayEditor array={data.plataformas || []} pathPrefix="lunify.plataformas" label="Plataformas" />
        <StringArrayEditor array={data.tecnologias || []} pathPrefix="lunify.tecnologias" label="Tecnologías" />
        <StringArrayEditor array={data.idiomas || []} pathPrefix="lunify.idiomas" label="Idiomas" />
      </div>
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Características
        </h4>
        <ArrayEditor array={data.caracteristicas || []} pathPrefix="lunify.caracteristicas" itemLabel="Característica" fields={[
          { key: "titulo", label: "Título" },
          { key: "descripcion", label: "Descripción", textarea: true, rows: 2 },
        ]} />
      </div>
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Capturas
        </h4>
        <ArrayEditor array={data.capturas || []} pathPrefix="lunify.capturas" itemLabel="Captura" fields={[
          { key: "url", label: "URL imagen" },
          { key: "caption", label: "Caption" },
        ]} />
      </div>
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Enlaces
        </h4>
        <ObjEditor obj={data.enlaces} pathPrefix="lunify.enlaces" fields={[
          { key: "web", label: "Web URL" },
          { key: "github", label: "GitHub URL" },
          { key: "plugins", label: "Plugins URL" },
          { key: "themes", label: "Themes URL" },
        ]} />
      </div>
    </>
  );

  if (section === "projects") return (
    <ArrayEditor array={data || []} pathPrefix="projects" itemLabel="Proyecto" fields={[
      { key: "title", label: "Título" },
      { key: "desc", label: "Descripción", textarea: true, rows: 2 },
      { key: "category", label: "Categoría" },
      { key: "image", label: "URL imagen (vacío = placeholder)" },
      { key: "github", label: "GitHub URL" },
      { key: "demo", label: "Demo URL" },
    ]} />
  );

  if (section === "tecnologia") return (
    <>
      <ObjEditor obj={data} pathPrefix="tecnologia" fields={[
        { key: "titulo", label: "Título" },
        { key: "intro", label: "Introducción", textarea: true, rows: 3 },
      ]} />
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Tecnologías
        </h4>
        <ArrayEditor array={data.items || []} pathPrefix="tecnologia.items" itemLabel="Tecnología" fields={[
          { key: "nombre", label: "Nombre" },
          { key: "icono", label: "Icono (FaReact, SiTypescript...)" },
          { key: "color", label: "Color (hex)" },
          { key: "nota", label: "Nota personal", textarea: true, rows: 2 },
        ]} />
      </div>
    </>
  );

  if (section === "diario") return (
    <>
      <ObjEditor obj={data} pathPrefix="diario" fields={[
        { key: "titulo", label: "Título" },
        { key: "subtitulo", label: "Subtítulo" },
        { key: "vacio", label: "Mensaje de estado vacío", textarea: true, rows: 2 },
      ]} />
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Entradas
        </h4>
        <ArrayEditor array={data.entradas || []} pathPrefix="diario.entradas" itemLabel="Entrada" fields={[
          { key: "fecha", label: "Fecha (YYYY-MM-DD)" },
          { key: "titulo", label: "Título" },
          { key: "texto", label: "Texto", textarea: true, rows: 5 },
        ]} />
      </div>
    </>
  );

  if (section === "currently") return (
    <>
      <ObjEditor obj={data} pathPrefix="currently" fields={[
        { key: "titulo", label: "Título" },
      ]} />
      <div className="my-4 border-t border-[#292524] pt-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#EA580C] mb-2">
          Items
        </h4>
        <ArrayEditor array={data.items || []} pathPrefix="currently.items" itemLabel="Item" fields={[
          { key: "label", label: "Label (Construyendo, Explorando...)" },
          { key: "value", label: "Valor" },
          { key: "emoji", label: "Emoji" },
        ]} />
      </div>
    </>
  );

  if (section === "contact") return (
    <ObjEditor obj={data} pathPrefix="contact" fields={[
      { key: "title", label: "Título" },
      { key: "subtitle", label: "Subtítulo" },
      { key: "heading", label: "Heading interior" },
      { key: "description", label: "Descripción", textarea: true, rows: 3 },
    ]} />
  );

  if (section === "footer") return (
    <ObjEditor obj={data} pathPrefix="footer" fields={[
      { key: "tagline", label: "Tagline" },
      { key: "taglineEnd", label: "Tagline final" },
      { key: "credit", label: "Crédito" },
      { key: "creditUrl", label: "Crédito URL" },
    ]} />
  );

  if (section === "seo") return (
    <ObjEditor obj={data} pathPrefix="seo" fields={[
      { key: "title", label: "Título SEO" },
      { key: "description", label: "Descripción SEO", textarea: true, rows: 2 },
      { key: "siteUrl", label: "URL del sitio" },
    ]} />
  );

  return (
    <p className="text-stone-500 text-sm">
      Sección "{section}" sin editor configurado.
    </p>
  );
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
    if (confirm("¿Resetear TODO a los valores por defecto?")) {
      reset();
      toast("Contenido reseteado", "info");
    }
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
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
    <div className="min-h-screen bg-[#141210] text-stone-200 pb-20 md:pb-0">
      {/* Topbar */}
      <div className="sticky top-0 z-40 bg-[#141210]/95 backdrop-blur-lg border-b border-[#292524]">
        <div className="max-w-6xl mx-auto px-3 md:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={() => setShowSearch(true)}
              className="p-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] text-stone-400 hover:text-[#EA580C] min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors"
              aria-label="Buscar"
            >
              <FaSearch className="text-sm" />
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-400 transition-colors"
              aria-label="Menú"
            >
              {mobileMenu ? <FaTimes /> : <FaBars />}
            </button>
            <div className="min-w-0">
              <h1 className="font-serif text-lg md:text-2xl font-light tracking-tight text-stone-100 truncate">
                José Andrés<span className="text-[#EA580C]">.</span>
              </h1>
              <p className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-stone-500 truncate">
                Panel privado
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] text-xs md:text-sm text-stone-300 min-h-[44px] transition-colors"
            >
              Ver sitio
            </a>
            <button
              onClick={handleExport}
              className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-[#C2410C] hover:bg-[#EA580C] text-xs md:text-sm text-white min-h-[44px] transition-colors"
              aria-label="Exportar JSON"
            >
              ⬇
            </button>
            <label className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-[#292524] hover:bg-[#3A3836] text-xs md:text-sm text-stone-300 cursor-pointer min-h-[44px] transition-colors">
              ⬆
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={() => { logoutAdmin(); setAuthed(false); }}
              className="p-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-400 hover:text-red-400 transition-colors"
              aria-label="Salir"
            >
              <FaSignOutAlt />
            </button>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="md:hidden overflow-x-auto px-3 pb-2 scrollbar-hide">
          <div className="flex gap-2 min-w-max">
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                onClick={() => setActive(s.key)}
                className={`px-3 py-2 rounded-lg text-xs whitespace-nowrap min-h-[40px] transition-colors ${
                  active === s.key
                    ? "bg-[#C2410C] text-white"
                    : "bg-[#1C1917] text-stone-400 hover:bg-[#292524]"
                }`}
              >
                <span className="mr-1.5">{s.emoji}</span>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showSearch && (
        <div
          className="fixed inset-0 z-50 bg-[#141210]/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setShowSearch(false)}
        >
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <AdminSearch onNavigate={setActive} onClose={() => setShowSearch(false)} />
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-3 md:px-6 py-4 md:py-6 grid md:grid-cols-4 gap-4 md:gap-6">
        {/* Desktop sidebar */}
        <nav className="hidden md:block md:col-span-1 space-y-0.5">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-2.5 ${
                active === s.key
                  ? "bg-[#C2410C] text-white"
                  : "text-stone-400 hover:bg-[#1C1917] hover:text-stone-100"
              }`}
            >
              <span className="text-sm opacity-80">{s.emoji}</span>
              <span className="flex-1">{s.label}</span>
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-[#292524] space-y-1.5">
            <a
              href="/"
              className="block px-3 py-2 rounded-lg bg-[#1C1917] hover:bg-[#292524] text-sm text-stone-300 text-center transition-colors"
            >
              Ver sitio
            </a>
            <button
              onClick={handleExport}
              className="w-full px-3 py-2 rounded-lg bg-[#C2410C] hover:bg-[#EA580C] text-sm text-white transition-colors"
            >
              ⬇ Exportar JSON
            </button>
            <label className="block px-3 py-2 rounded-lg bg-[#292524] hover:bg-[#3A3836] text-sm text-stone-300 text-center cursor-pointer transition-colors">
              ⬆ Importar
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={handleReset}
              className="w-full px-3 py-2 rounded-lg bg-red-900/40 hover:bg-red-800/60 text-sm text-red-200 transition-colors"
            >
              ↺ Reset
            </button>
          </div>
        </nav>

        {/* Content */}
        <div className="md:col-span-3 p-4 md:p-6 rounded-2xl bg-[#1C1917] border border-[#292524]">
          {active === "_dashboard" ? (
            <AdminDashboard onNavigate={setActive} />
          ) : (
            <>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#292524]">
                <span className="text-xl">{currentSection?.emoji}</span>
                <h2 className="font-serif text-xl md:text-2xl font-light text-stone-100">
                  {currentSection?.label}
                </h2>
              </div>
              <SectionBody section={active} />
              <div className="mt-8 pt-6 border-t border-[#292524]">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone-500 mb-2">
                  Para producción
                </p>
                <ol className="text-xs text-stone-400 space-y-1 list-decimal list-inside">
                  <li>Exportar JSON</li>
                  <li>Reemplazar <code className="text-[#EA580C]">src/data/content.json</code></li>
                  <li><code className="text-[#EA580C]">git add . && git commit && git push</code></li>
                </ol>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile bottom actions */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 bg-[#141210]/95 backdrop-blur-lg border-t border-[#292524] z-40"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-around px-3 py-2">
          <button
            onClick={handleExport}
            className="flex flex-col items-center gap-0.5 py-2 px-3 text-[10px] text-stone-400 hover:text-[#EA580C] min-h-[52px] transition-colors"
          >
            <span className="text-base">⬇</span>
            <span>Exportar</span>
          </button>
          <label className="flex flex-col items-center gap-0.5 py-2 px-3 text-[10px] text-stone-400 hover:text-[#EA580C] min-h-[52px] cursor-pointer transition-colors">
            <span className="text-base">⬆</span>
            <span>Importar</span>
            <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
          </label>
          <button
            onClick={handleReset}
            className="flex flex-col items-center gap-0.5 py-2 px-3 text-[10px] text-stone-400 hover:text-red-400 min-h-[52px] transition-colors"
          >
            <span className="text-base">↺</span>
            <span>Reset</span>
          </button>
          <a
            href="/"
            className="flex flex-col items-center gap-0.5 py-2 px-3 text-[10px] text-stone-400 hover:text-[#EA580C] min-h-[52px] transition-colors"
          >
            <span className="text-base">↗</span>
            <span>Sitio</span>
          </a>
        </div>
      </div>
    </div>
  );
}
