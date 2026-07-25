const rateLimit = require('express-rate-limit');
const env = require('../config/env');

/**
 * Throttles /api/audit specifically — this endpoint does outbound network
 * I/O on our behalf, so it's the one worth protecting from abuse.
 */
const auditRateLimiter = rateLimit({
  windowMs: env.rateLimitWindowMs,
  max: env.rateLimitMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: 'Too many audit requests. Please wait a moment and try again.',
      code: 'RATE_LIMITED',
    },
  },
});

module.exports = auditRateLimiter;
