import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Footer() {
  const { content } = useContent();
  const p = content.perfil;
  const f = content.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-light-border dark:border-dark-border py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl font-medium text-ink dark:text-slate-100">
              {p.nombreCompleto}<span className="text-primary">.</span>
            </p>
            <p className="text-sm text-stone-500 dark:text-stone-500 mt-1">
              © {year} &middot; Hecho con cuidado, café y curiosidad
            </p>
          </div>

          <div className="flex items-center gap-5 text-stone-500 dark:text-stone-400">
            <a
              href={`https://github.com/${p.github}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <FaGithub className="text-lg" />
            </a>
            <a
              href={`https://linkedin.com/in/${p.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-lg" />
            </a>
            <a
              href={`mailto:${p.email}`}
              className="hover:text-primary transition-colors"
              aria-label="Email"
            >
              <FaEnvelope className="text-lg" />
            </a>
          </div>
        </div>

        {f?.credit && (
          <p className="text-center text-xs text-stone-400 dark:text-stone-600 mt-8">
            Inspirado originalmente en el trabajo de{" "}
            <a
              href={f.creditUrl}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              {f.credit}
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
