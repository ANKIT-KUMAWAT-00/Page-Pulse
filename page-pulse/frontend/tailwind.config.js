/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111827',
          muted: '#6B7280',
          soft: '#9CA3AF',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          canvas: '#F7F8FC',
          raised: '#F1F2F9',
        },
        brand: {
          start: '#4F46E5',
          mid: '#6D3EE0',
          end: '#7C3AED',
        },
        pulse: {
          cyan: '#0891B2',
          success: '#059669',
          danger: '#DC2626',
          amber: '#D97706',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17, 24, 39, 0.04), 0 8px 24px -8px rgba(79, 70, 229, 0.12)',
        card: '0 1px 3px rgba(17, 24, 39, 0.05), 0 12px 32px -12px rgba(79, 70, 229, 0.18)',
        cardHover: '0 4px 8px rgba(17, 24, 39, 0.06), 0 20px 40px -14px rgba(79, 70, 229, 0.28)',
        glow: '0 0 0 1px rgba(124, 58, 237, 0.08), 0 8px 30px -6px rgba(124, 58, 237, 0.35)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.35)', opacity: '0.6' },
        },
        pulseSweep: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out both',
        riseIn: 'riseIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
        pulseDot: 'pulseDot 1.8s ease-in-out infinite',
        pulseSweep: 'pulseSweep 1.4s linear infinite',
        shimmer: 'shimmer 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
