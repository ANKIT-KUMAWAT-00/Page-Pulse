/**
 * AppError represents a predictable, "operational" failure — a bad URL,
 * a timeout, an unreachable host — as opposed to a bug in our own code.
 * The global error handler uses `isOperational` to decide how much detail
 * is safe to send back to the client.
 */
class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
