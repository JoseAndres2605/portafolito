import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

const FOOTER = {
  name: "José Andrés Pérez",
  github: "https://github.com/joseandresdev",
  linkedin: "https://linkedin.com/in/joseandresdev",
  email: "tu@email.com",
  credit: "https://github.com/soumyajit4419/Portfolio",
};

export default function Footer() {
  return (
    <footer className="border-t border-light-border dark:border-dark-border py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-lg">
              {FOOTER.name}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              © {new Date().getFullYear()} — Hecho con <FaHeart className="inline text-red-500 mx-1" /> y mucho café
            </p>
          </div>

          <div className="flex gap-4 text-xl text-slate-600 dark:text-slate-400">
            <a href={FOOTER.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub"><FaGithub /></a>
            <a href={FOOTER.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={`mailto:${FOOTER.email}`} className="hover:text-primary transition-colors" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-500 mt-8">
          Inspirado en el trabajo original de{" "}
          <a href={FOOTER.credit} target="_blank" rel="noreferrer" className="text-primary hover:underline">
            Soumyajit Behera
          </a>
        </p>
      </div>
    </footer>
  );
}
