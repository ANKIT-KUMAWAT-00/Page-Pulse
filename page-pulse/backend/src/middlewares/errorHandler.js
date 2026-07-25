const env = require('../config/env');

/**
 * Last-resort safety net. Every thrown error — operational (AppError) or
 * not — funnels through here so the process never crashes and the client
 * always gets a well-formed JSON error instead of a stack trace or a
 * hung connection.
 */
function errorHandler(err, req, res, _next) {
  const statusCode = err.isOperational && err.statusCode ? err.statusCode : 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.isOperational ? err.message : 'Something went wrong on our end. Please try again.';

  if (!err.isOperational) {
    // Unexpected errors are worth real logging so they can be fixed —
    // operational ones (bad URL, timeout) are expected traffic, not bugs.
    // eslint-disable-next-line no-console
    console.error('[UNEXPECTED ERROR]', err);
  }

  const body = {
    success: false,
    error: { message, code },
  };

  if (env.nodeEnv === 'development' && !err.isOperational) {
    body.error.stack = err.stack;
  }

  res.status(statusCode).json(body);
}

module.exports = errorHandler;
