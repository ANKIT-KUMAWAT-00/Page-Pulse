const WAVE_PATH =
  'M0,50 L42,50 L54,50 L63,18 L72,88 L81,36 L90,50 L150,50 L192,50 L204,50 L213,18 L222,88 L231,36 L240,50 ' +
  'L300,50 L342,50 L354,50 L363,18 L372,88 L381,36 L390,50 L450,50 L492,50 L504,50 L513,18 L522,88 L531,36 ' +
  'L540,50 L600,50 L642,50 L654,50 L663,18 L672,88 L681,36 L690,50 L750,50 L792,50 L804,50 L813,18 L822,88 ' +
  'L831,36 L840,50 L900,50';

/**
 * The brand's signature element: an EKG-style line that stands in for the
 * literal "pulse" in Page Pulse. In its idle state it's a quiet ambient
 * backdrop; in its active state it becomes the loading indicator while a
 * site is being scanned, sweeping left to right instead of a generic spinner.
 */
function PulseWave({ active = false, className = '' }) {
  return (
    <svg
      viewBox="0 0 900 100"
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label={active ? 'Scanning site' : undefined}
      aria-hidden={active ? undefined : 'true'}
    >
      <path
        d={WAVE_PATH}
        fill="none"
        stroke="url(#pulse-gradient)"
        strokeWidth={active ? 3 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={active ? 'animate-pulseSweep' : ''}
        style={
          active
            ? { strokeDasharray: 1000, strokeDashoffset: 1000 }
            : { opacity: 0.35 }
        }
      />
      <defs>
        <linearGradient id="pulse-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="50%" stopColor="#6D3EE0" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default PulseWave;
