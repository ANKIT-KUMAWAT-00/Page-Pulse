const dns = require('node:dns').promises;
const net = require('node:net');
const AppError = require('./AppError');

const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

// Private / reserved ranges we refuse to audit, so the service can't be used
// as a proxy to probe a caller's own internal network (SSRF protection).
const BLOCKED_HOSTNAMES = new Set(['localhost', '0.0.0.0', '::1']);

function isPrivateIp(ip) {
  if (net.isIP(ip) === 4) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 127) return true; // loopback
    if (a === 169 && b === 254) return true; // link-local
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    return false;
  }
  if (net.isIP(ip) === 6) {
    return ip === '::1' || ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80');
  }
  return false;
}

/**
 * Normalizes user input into a fully-qualified URL string.
 * Accepts input with or without a protocol (e.g. "openai.com" -> "https://openai.com").
 */
function normalizeUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.trim().length === 0) {
    throw new AppError('A URL is required.', 400, 'MISSING_URL');
  }

  let candidate = rawUrl.trim();
  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new AppError('That URL doesn\u2019t look valid. Check the format and try again.', 400, 'INVALID_URL');
  }

  if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
    throw new AppError('Only http:// and https:// URLs are supported.', 400, 'UNSUPPORTED_PROTOCOL');
  }

  if (!parsed.hostname || !parsed.hostname.includes('.') && parsed.hostname !== 'localhost') {
    throw new AppError('That URL doesn\u2019t look valid. Check the format and try again.', 400, 'INVALID_URL');
  }

  if (BLOCKED_HOSTNAMES.has(parsed.hostname.toLowerCase())) {
    throw new AppError('Local or internal addresses can\u2019t be audited.', 400, 'BLOCKED_HOST');
  }

  return parsed;
}

/**
 * Resolves the hostname and rejects private/internal IP ranges.
 * Called right before the actual fetch, after normalization.
 */
async function assertPublicHost(parsedUrl) {
  const ipLiteral = net.isIP(parsedUrl.hostname);
  if (ipLiteral) {
    if (isPrivateIp(parsedUrl.hostname)) {
      throw new AppError('Local or internal addresses can\u2019t be audited.', 400, 'BLOCKED_HOST');
    }
    return;
  }

  try {
    const records = await dns.lookup(parsedUrl.hostname, { all: true });
    if (records.some((r) => isPrivateIp(r.address))) {
      throw new AppError('That host resolves to a private network and can\u2019t be audited.', 400, 'BLOCKED_HOST');
    }
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError('That domain couldn\u2019t be resolved. Double-check the URL.', 400, 'DNS_LOOKUP_FAILED');
  }
}

module.exports = { normalizeUrl, assertPublicHost };
