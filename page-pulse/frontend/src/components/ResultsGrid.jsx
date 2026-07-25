import ResultCard from './ResultCard';
import { fallbackText, formatNumber } from '../utils/formatters';

function statusTone(status) {
  if (status >= 200 && status < 300) return 'success';
  if (status >= 300 && status < 400) return 'amber';
  return 'danger';
}

function altImageTone(count) {
  if (count === 0) return 'success';
  if (count <= 5) return 'amber';
  return 'danger';
}

function buildCards(report) {
  return [
    { icon: '🌐', label: 'URL', value: report.url, index: 0, wide: true },
    {
      icon: '✅',
      label: 'HTTP Status',
      value: report.status,
      tone: statusTone(report.status),
      mono: true,
      index: 1,
    },
    { icon: '⚡', label: 'Response Time', value: report.responseTime, mono: true, index: 2 },
    { icon: '#️⃣', label: 'H1 Count', value: formatNumber(report.h1Count), mono: true, index: 3 },
    {
      icon: '🖼',
      label: 'Images Missing Alt',
      value: formatNumber(report.missingAltImages),
      tone: altImageTone(report.missingAltImages),
      mono: true,
      index: 4,
    },
    { icon: '📚', label: 'Word Count', value: formatNumber(report.wordCount), mono: true, index: 5 },
    { icon: '📄', label: 'Page Title', value: fallbackText(report.title), index: 6, wide: true },
    {
      icon: '📝',
      label: 'Meta Description',
      value: fallbackText(report.metaDescription, 'No meta description found'),
      index: 7,
      wide: true,
    },
  ];
}

function ResultsGrid({ report }) {
  const cards = buildCards(report);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <ResultCard key={card.label} {...card} />
      ))}
    </div>
  );
}

export default ResultsGrid;
