function ResultCard({ icon, label, value, tone = 'neutral', mono = false, index = 0, wide = false }) {
  const toneClasses = {
    neutral: 'text-ink',
    success: 'text-pulse-success',
    danger: 'text-pulse-danger',
    amber: 'text-pulse-amber',
  };

  return (
    <div
      className={`group animate-riseIn rounded-2xl border border-black/5 bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover ${
        wide ? 'sm:col-span-2 lg:col-span-2' : ''
      }`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-start/8 text-lg transition-transform duration-300 group-hover:scale-110">
        <span aria-hidden="true">{icon}</span>
      </div>

      <p className="text-xs font-medium uppercase tracking-wide text-ink-soft">{label}</p>

      <p
        className={`mt-1.5 break-words text-lg font-semibold leading-snug ${toneClasses[tone]} ${
          mono ? 'font-mono text-base' : 'font-display'
        }`}
      >
        {value}
      </p>
    </div>
  );
}

export default ResultCard;
