require('dotenv').config();

/**
 * Single source of truth for runtime configuration.
 * Reading env vars in one place keeps the rest of the codebase free of
 * `process.env` scattered around, and gives every value a safe default.
 */
const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',

  requestTimeoutMs: Number(process.env.REQUEST_TIMEOUT_MS) || 10000,
  maxHtmlSizeBytes: Number(process.env.MAX_HTML_SIZE_BYTES) || 5_000_000, // 5 MB

  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
  rateLimitMaxRequests: Number(process.env.RATE_LIMIT_MAX_REQUESTS) || 20,
};

module.exports = env;
