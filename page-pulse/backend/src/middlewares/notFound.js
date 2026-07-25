function notFound(req, res) {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.method} ${req.originalUrl} does not exist.`,
      code: 'ROUTE_NOT_FOUND',
    },
  });
}

module.exports = notFound;
