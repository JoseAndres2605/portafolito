import { useEffect, useState } from "react";

/**
 * Devuelve el id de la sección actualmente visible en el viewport.
 * @param {string[]} sections - Lista de ids (sin #)
 */
export function useActiveSection(sections) {
  const [active, setActive] = useState(sections[0] || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return active;
}
