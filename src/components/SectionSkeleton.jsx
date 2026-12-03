export default function SectionSkeleton({ minHeight = "70vh" }) {
  return (
    <section className="section-container" style={{ minHeight }} aria-hidden="true">
      <div className="animate-pulse">
        <div className="h-3 w-24 bg-stone-200 dark:bg-stone-800 rounded mb-8" />
        <div className="h-12 w-2/3 max-w-md bg-stone-200 dark:bg-stone-800 rounded mb-6" />
        <div className="space-y-3 max-w-2xl">
          <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded" />
          <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-5/6" />
          <div className="h-4 bg-stone-200 dark:bg-stone-800 rounded w-4/6" />
        </div>
      </div>
    </section>
  );
}
