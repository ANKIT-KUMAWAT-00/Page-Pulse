const axios = require('axios');
const AppError = require('../utils/AppError');
const env = require('../config/env');

const USER_AGENT =
  'PagePulseBot/1.0 (+https://digitalheroesco.com; website auditor, respects standard HTTP semantics)';

/**
 * Fetches a URL and returns the raw response plus timing/content metadata.
 * Deliberately does NOT throw on non-2xx HTTP status codes — a 404 page is
 * still a page we can audit — but does throw on network-level failures
 * (DNS, timeout, connection refused) and on responses that are too large
 * or clearly not HTML.
 */
async function fetchPage(targetUrl) {
  const startedAt = process.hrtime.bigint();

  let response;
  try {
    response = await axios.get(targetUrl.toString(), {
      timeout: env.requestTimeoutMs,
      maxContentLength: env.maxHtmlSizeBytes,
      maxRedirects: 5,
      responseType: 'text',
      // Accept any status so we can report it, but still catch on true errors
      validateStatus: () => true,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml',
      },
    });
  } catch (err) {
    throw mapAxiosError(err);
  }

  const responseTimeMs = Number(process.hrtime.bigint() - startedAt) / 1_000_000;
  const contentType = String(response.headers['content-type'] || '').toLowerCase();

  if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
    throw new AppError(
      `That URL didn't return an HTML page (content-type: ${contentType || 'unknown'}).`,
      422,
      'NOT_HTML',
    );
  }

  return {
    html: typeof response.data === 'string' ? response.data : String(response.data),
    status: response.status,
    responseTimeMs: Math.round(responseTimeMs),
    contentType,
  };
}

function mapAxiosError(err) {
  if (axios.isCancel(err)) {
    return new AppError('The request was cancelled.', 499, 'REQUEST_CANCELLED');
  }

  if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
    return new AppError('The site took too long to respond.', 504, 'TIMEOUT');
  }

  if (err.code === 'ENOTFOUND' || err.code === 'EAI_AGAIN') {
    return new AppError('That domain couldn\u2019t be resolved. Double-check the URL.', 400, 'DNS_LOOKUP_FAILED');
  }

  if (err.code === 'ECONNREFUSED') {
    return new AppError('The server refused the connection.', 502, 'CONNECTION_REFUSED');
  }

  if (err.code === 'ERR_FR_MAX_CONTENT_LENGTH_EXCEEDED') {
    return new AppError('That page is too large to audit.', 413, 'PAGE_TOO_LARGE');
  }

  if (err.code === 'CERT_HAS_EXPIRED' || err.code?.startsWith('ERR_TLS')) {
    return new AppError('The site\u2019s SSL certificate could not be verified.', 502, 'TLS_ERROR');
  }

  return new AppError('Could not reach that website. It may be down or blocking requests.', 502, 'FETCH_FAILED');
}

module.exports = { fetchPage };
