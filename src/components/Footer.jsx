import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import { useContent } from "../context/ContentContext";

export default function Footer() {
  const { content } = useContent();
  const f = content.footer;
  const p = content.perfil;

  return (
    <footer className="border-t border-light-border dark:border-dark-border py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-lg">{p.nombreCompleto}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">© {new Date().getFullYear()} — {f.tagline} <FaHeart className="inline text-red-500 mx-1" /> {f.taglineEnd}</p>
          </div>
          <div className="flex gap-4 text-xl text-slate-600 dark:text-slate-400">
            <a href={`https://github.com/${p.github}`} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaGithub /></a>
            <a href={`https://linkedin.com/in/${p.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><FaLinkedin /></a>
            <a href={`mailto:${p.email}`} className="hover:text-primary transition-colors"><FaEnvelope /></a>
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 dark:text-slate-500 mt-8">
          Inspirado en el trabajo original de <a href={f.creditUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">{f.credit}</a>
        </p>
      </div>
    </footer>
  );
}
