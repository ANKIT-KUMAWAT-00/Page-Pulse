import { useState } from 'react';
import { getUrlValidationError } from '../utils/validators';

function UrlForm({ onSubmit, isLoading }) {
  const [value, setValue] = useState('');
  const [touchedError, setTouchedError] = useState('');

  function handleChange(event) {
    setValue(event.target.value);
    if (touchedError) setTouchedError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationError = getUrlValidationError(value);
    if (validationError) {
      setTouchedError(validationError);
      return;
    }
    onSubmit(value.trim());
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-2xl px-6">
      <div
        className={`flex flex-col gap-2 rounded-2xl border bg-surface p-2 shadow-card transition-shadow sm:flex-row sm:items-center ${
          touchedError ? 'border-pulse-danger/40' : 'border-black/5 focus-within:border-brand-start/30'
        }`}
      >
        <label htmlFor="url-input" className="sr-only">
          Website URL
        </label>
        <input
          id="url-input"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="Enter a website URL — e.g. openai.com"
          value={value}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full flex-1 rounded-xl bg-transparent px-4 py-3.5 text-base text-ink placeholder:text-ink-soft focus:outline-none disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="group relative shrink-0 overflow-hidden rounded-xl bg-gradient-to-r from-brand-start to-brand-end px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 will-change-transform hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-soft"
        >
          <span className="relative flex items-center justify-center gap-2">
            {isLoading ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-90"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  />
                </svg>
                Analyzing…
              </>
            ) : (
              <>
                Analyze Website
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10h12M11 5l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </span>
        </button>
      </div>

      {touchedError && (
        <p className="mt-2 pl-1 text-sm font-medium text-pulse-danger animate-fadeIn">{touchedError}</p>
      )}
    </form>
  );
}

export default UrlForm;
