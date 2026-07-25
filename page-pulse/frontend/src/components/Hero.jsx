import PulseWave from './PulseWave';

function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-6 pt-4 text-center animate-fadeIn">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-start/15 bg-brand-start/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-brand-start">
        Website SEO &amp; Page Auditor
      </p>

      <h1 className="font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
        <span className="bg-gradient-to-r from-brand-start via-brand-mid to-brand-end bg-clip-text text-transparent">
          Page Pulse
        </span>
      </h1>

      <p className="mx-auto mt-4 max-w-xl text-base text-ink-muted sm:text-lg">
        Analyze any website instantly and get important SEO and page insights.
      </p>

      <PulseWave className="mx-auto mt-8 h-10 w-full max-w-md text-brand-mid" />
    </section>
  );
}

export default Hero;
