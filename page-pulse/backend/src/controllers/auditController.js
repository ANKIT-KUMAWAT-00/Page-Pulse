const { normalizeUrl, assertPublicHost } = require('../utils/urlValidator');
const { fetchPage } = require('../services/scraperService');
const { analyzeHtml } = require('../services/analyzerService');
const asyncHandler = require('../utils/asyncHandler');

/**
 * POST /api/audit
 * Body: { "url": "https://example.com" }
 */
const auditWebsite = asyncHandler(async (req, res) => {
  const parsedUrl = normalizeUrl(req.body.url);
  await assertPublicHost(parsedUrl);

  const { html, status, responseTimeMs } = await fetchPage(parsedUrl);
  const { title, metaDescription, h1Count, missingAltImages, wordCount } = analyzeHtml(html);

  res.status(200).json({
    success: true,
    data: {
      url: parsedUrl.toString(),
      status,
      responseTime: `${responseTimeMs} ms`,
      title,
      metaDescription,
      h1Count,
      missingAltImages,
      wordCount,
    },
  });
});

module.exports = { auditWebsite };
