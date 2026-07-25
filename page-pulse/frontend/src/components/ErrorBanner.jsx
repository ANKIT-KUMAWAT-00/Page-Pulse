function ErrorBanner({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-2xl animate-riseIn rounded-2xl border border-pulse-danger/20 bg-pulse-danger/5 p-6 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-pulse-danger/10 text-xl">
        <span aria-hidden="true">⚠️</span>
      </div>
      <p className="font-display text-base font-semibold text-ink">Couldn&rsquo;t complete the audit</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-ink-muted">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-xl border border-black/10 bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand-start/30 hover:text-brand-start"
      >
        Try again
      </button>
    </div>
  );
}

export default ErrorBanner;
