import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from "react-icons/fa";

const GITHUB_USER = "joseandresdev";
const MAX_REPOS = 6;

const LANG_COLORS = {
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Python: "#3776AB",
  HTML: "#E34F26",
  CSS: "#1572B6",
  Java: "#007396",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Ruby: "#CC342D",
  PHP: "#777BB4",
  "C#": "#239120",
  "C++": "#00599C",
  C: "#A8B9CC",
  Shell: "#89E051",
  Vue: "#41B883",
  Svelte: "#FF3E00",
};

export default function GitHubProjects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = import.meta.env.VITE_GITHUB_TOKEN;
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`,
      { headers }
    )
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub API error ${r.status}`);
        return r.json();
      })
      .then((data) => {
        const sorted = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, MAX_REPOS);
        setRepos(sorted);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, []);

  return (
    <section id="github" ref={ref} className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-title text-center"
      >
        Repos de GitHub
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16"
      >
        Lo último y más popular que tengo público en GitHub
      </motion.p>

      {loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: MAX_REPOS }).map((_, i) => (
            <div key={i} className="h-44 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border animate-pulse shimmer" />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center text-slate-500 dark:text-slate-400 p-8 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <p className="mb-2">No se pudieron cargar los repos.</p>
          <p className="text-xs">({error})</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="group flex flex-col h-full p-6 rounded-2xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border hover:border-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-start justify-between mb-3">
                <FaGithub className="text-2xl text-slate-500 group-hover:text-primary transition-colors" />
                <FaExternalLinkAlt className="text-xs text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-bold mb-2 truncate group-hover:text-primary transition-colors">
                {repo.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 flex-grow">
                {repo.description || "Sin descripción"}
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                {repo.language && (
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ background: LANG_COLORS[repo.language] || "#888" }} />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1"><FaStar /> {repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><FaCodeBranch /> {repo.forks_count}</span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </section>
  );
}
