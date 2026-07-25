/**
 * Lightweight, optimistic client-side check — good enough to catch typos
 * before spending a network round trip. The backend remains the source of
 * truth for validation; this only exists for instant UI feedback.
 */
export function getUrlValidationError(rawValue) {
  const value = rawValue.trim();

  if (!value) {
    return 'Enter a URL to analyze.';
  }

  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return 'That doesn\u2019t look like a valid URL.';
  }

  if (!parsed.hostname.includes('.')) {
    return 'That doesn\u2019t look like a valid URL.';
  }

  return null;
}
