import { useState } from "react";

/**
 * Imagen con:
 * - Blur placeholder mientras carga
 * - Lazy load nativo
 * - Aspect ratio fijo (evita saltos de layout / CLS)
 * - Fade-in suave al cargar
 */
export default function OptimizedImage({
  src,
  alt = "",
  aspectRatio = "16/10",
  className = "",
  loading = "lazy",
  objectFit = "cover",
  priority = false,
  onClick,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
      onClick={onClick}
    >
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-stone-200 to-stone-100 dark:from-stone-800 dark:to-stone-900 animate-pulse" />
      )}

      {!error && (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full transition-all duration-700 ${
            loaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-sm scale-105"
          }`}
          style={{ objectFit }}
        />
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface dark:bg-dark-card text-stone-400 dark:text-stone-600 text-xs font-mono">
          imagen no disponible
        </div>
      )}
    </div>
  );
}
