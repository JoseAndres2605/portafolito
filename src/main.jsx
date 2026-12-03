import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ContentProvider } from "./context/ContentContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import { ToastProvider } from "./context/ToastContext";
import App from "./App";
import "./index.css";

// Registrar Service Worker solo en producción
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Fallo silencioso — no rompe la app
    });
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <ContentProvider>
          <ToastProvider>
            <LanguageProvider>
            <App />
          </LanguageProvider>
          </ToastProvider>
        </ContentProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
