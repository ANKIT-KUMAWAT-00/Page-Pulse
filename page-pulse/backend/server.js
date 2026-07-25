const app = require('./src/app');
const env = require('./src/config/env');

const server = app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Page Pulse API listening on port ${env.port} [${env.nodeEnv}]`);
});

// Catch anything that slips past Express's own error handling so the
// process degrades gracefully instead of crashing silently in production.
process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('[UNHANDLED REJECTION]', reason);
});

process.on('SIGTERM', () => {
  // eslint-disable-next-line no-console
  console.log('SIGTERM received, shutting down gracefully.');
  server.close(() => process.exit(0));
});

module.exports = server;
