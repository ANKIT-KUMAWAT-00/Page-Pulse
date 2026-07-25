const AppError = require('../utils/AppError');

/**
 * Guards the controller from malformed request bodies (wrong content-type,
 * missing field, wrong type) before any network work happens.
 */
function validateAuditBody(req, _res, next) {
  const { url } = req.body ?? {};

  if (url === undefined || url === null) {
    return next(new AppError('Request body must include a "url" field.', 400, 'MISSING_URL'));
  }

  if (typeof url !== 'string') {
    return next(new AppError('"url" must be a string.', 400, 'INVALID_URL_TYPE'));
  }

  if (url.trim().length > 2048) {
    return next(new AppError('URL is too long.', 400, 'URL_TOO_LONG'));
  }

  next();
}

module.exports = validateAuditBody;
