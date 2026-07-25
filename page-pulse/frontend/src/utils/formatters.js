export function formatNumber(value) {
  if (typeof value !== 'number') return '\u2014';
  return value.toLocaleString('en-US');
}

export function fallbackText(value, placeholder = 'Not found') {
  if (value === null || value === undefined || value === '') return placeholder;
  return value;
}

export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  // Fallback for browsers/contexts without the async Clipboard API.
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const succeeded = document.execCommand('copy');
  document.body.removeChild(textarea);
  return succeeded;
}
