import { createContext, useContext, useState, useEffect } from "react";
import DEFAULTS from "../data/content.json";

const ContentContext = createContext();
const STORAGE_KEY = "portfolio_content";

function deepMerge(base, override) {
  if (Array.isArray(base)) return override ?? base;
  if (typeof base !== "object" || base === null) return override ?? base;
  const out = { ...base };
  for (const k of Object.keys(override || {})) {
    out[k] = deepMerge(base[k], override[k]);
  }
  return out;
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return deepMerge(DEFAULTS, JSON.parse(stored));
    } catch {}
    return DEFAULTS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  const update = (pathStr, value) => {
    setContent((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = pathStr.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (obj[keys[i]] == null) obj[keys[i]] = {};
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const reset = () => { localStorage.removeItem(STORAGE_KEY); setContent(DEFAULTS); };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "content.json"; a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (text) => {
    try {
      const parsed = JSON.parse(text);
      setContent(deepMerge(DEFAULTS, parsed));
      return true;
    } catch { return false; }
  };

  return (
    <ContentContext.Provider value={{ content, update, reset, exportJSON, importJSON }}>
      {children}
    </ContentContext.Provider>
  );
}

export const useContent = () => useContext(ContentContext);
