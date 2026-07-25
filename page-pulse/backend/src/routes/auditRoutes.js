const express = require('express');
const { auditWebsite } = require('../controllers/auditController');
const validateAuditBody = require('../middlewares/validateAuditBody');
const auditRateLimiter = require('../middlewares/rateLimiter');

const router = express.Router();

router.post('/audit', auditRateLimiter, validateAuditBody, auditWebsite);

module.exports = router;
