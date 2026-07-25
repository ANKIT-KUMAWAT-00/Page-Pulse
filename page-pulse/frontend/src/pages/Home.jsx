import Hero from '../components/Hero';
import UrlForm from '../components/UrlForm';
import PulseWave from '../components/PulseWave';
import SkeletonCard from '../components/SkeletonCard';
import ResultsGrid from '../components/ResultsGrid';
import ErrorBanner from '../components/ErrorBanner';
import ActionBar from '../components/ActionBar';
import { useAudit, AUDIT_STATUS } from '../hooks/useAudit';

const SKELETON_COUNT = 6;

function Home() {
  const { status, data, errorMessage, runAudit, reset } = useAudit();

  return (
    <main className="flex-1">
      <Hero />

      <UrlForm onSubmit={runAudit} isLoading={status === AUDIT_STATUS.LOADING} />

      <section className="mx-auto mt-10 max-w-4xl px-6 pb-16">
        {status === AUDIT_STATUS.LOADING && (
          <div className="animate-fadeIn">
            <PulseWave active className="mx-auto mb-8 h-8 w-full max-w-sm text-brand-mid" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <SkeletonCard key={i} delayMs={i * 60} />
              ))}
            </div>
          </div>
        )}

        {status === AUDIT_STATUS.ERROR && (
          <ErrorBanner message={errorMessage} onRetry={reset} />
        )}

        {status === AUDIT_STATUS.SUCCESS && data && (
          <div className="space-y-6">
            <ResultsGrid report={data} />
            <ActionBar report={data} onReset={reset} />
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
