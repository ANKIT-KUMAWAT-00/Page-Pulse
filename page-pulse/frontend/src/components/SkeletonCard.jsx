function SkeletonCard({ delayMs = 0 }) {
  return (
    <div
      className="animate-fadeIn rounded-2xl border border-black/5 bg-surface p-5 shadow-card"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div className="skeleton mb-4 h-9 w-9 rounded-xl" />
      <div className="skeleton mb-2 h-3 w-20 rounded-full" />
      <div className="skeleton h-5 w-32 rounded-full" />
    </div>
  );
}

export default SkeletonCard;
