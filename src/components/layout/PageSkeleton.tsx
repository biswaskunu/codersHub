/** Shown while a lazily loaded route's code is being fetched. */
export default function PageSkeleton() {
  return (
    <div className="page-skeleton" role="status" aria-label="Loading page">
      <div className="sk sk-bar" />
      <div className="sk sk-title" />
      <div className="sk-grid">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="sk sk-card" />
        ))}
      </div>
    </div>
  );
}
