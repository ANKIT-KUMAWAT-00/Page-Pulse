const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const env = require('./config/env');
const auditRoutes = require('./routes/auditRoutes');
const healthRoutes = require('./routes/healthRoutes');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientOrigin.split(',').map((origin) => origin.trim()),
  }),
);
app.use(express.json({ limit: '10kb' }));
app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));

app.use('/api', healthRoutes);
app.use('/api', auditRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
