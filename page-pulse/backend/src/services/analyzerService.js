const cheerio = require('cheerio');

/**
 * Parses raw HTML and extracts the metrics Page Pulse reports on.
 * Kept pure (no I/O) so it's trivial to unit test independently of the
 * network layer.
 */
function analyzeHtml(html) {
  const $ = cheerio.load(html);

  const title = extractTitle($);
  const metaDescription = extractMetaDescription($);
  const h1Count = $('h1').length;
  const missingAltImages = countImagesMissingAlt($);
  const wordCount = countWords($);

  return { title, metaDescription, h1Count, missingAltImages, wordCount };
}

function extractTitle($) {
  const raw = $('head > title').first().text() || $('title').first().text();
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  return cleaned || null;
}

function extractMetaDescription($) {
  const content =
    $('meta[name="description"]').attr('content') ||
    $('meta[property="og:description"]').attr('content') ||
    '';
  const cleaned = content.replace(/\s+/g, ' ').trim();
  return cleaned || null;
}

function countImagesMissingAlt($) {
  let missing = 0;
  $('img').each((_, el) => {
    const alt = $(el).attr('alt');
    // Missing entirely, or present but empty/whitespace-only, both count —
    // an empty alt on a genuinely decorative image is valid, but we can't
    // tell intent apart here, so we flag anything with no meaningful text.
    if (alt === undefined || alt.trim().length === 0) {
      missing += 1;
    }
  });
  return missing;
}

function countWords($) {
  const clone = $('body').clone();
  clone.find('script, style, noscript, template, svg').remove();
  const text = clone.text().replace(/\s+/g, ' ').trim();
  if (!text) return 0;
  return text.split(' ').length;
}

module.exports = { analyzeHtml };
