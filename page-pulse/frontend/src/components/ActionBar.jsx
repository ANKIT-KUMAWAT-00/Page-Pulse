import { useState } from 'react';
import { copyToClipboard } from '../utils/formatters';

function ActionBar({ report, onReset }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const succeeded = await copyToClipboard(JSON.stringify(report, null, 2));
    if (succeeded) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-surface px-4 py-2.5 text-sm font-medium text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-start/30 hover:text-brand-start active:translate-y-0"
      >
        <span aria-hidden="true">{copied ? '✅' : '📋'}</span>
        {copied ? 'Copied to clipboard' : 'Copy JSON'}
      </button>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 rounded-xl border border-black/10 bg-surface px-4 py-2.5 text-sm font-medium text-ink-muted shadow-soft transition-all hover:-translate-y-0.5 hover:border-black/20 hover:text-ink active:translate-y-0"
      >
        <span aria-hidden="true">↺</span>
        Analyze another site
      </button>
    </div>
  );
}

export default ActionBar;
