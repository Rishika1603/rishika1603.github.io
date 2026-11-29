/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#090A0F',
        graphite: '#12141D',
        panel: '#171A24',
        chalk: '#F3F1F5',
        haze: '#A5A5B5',
        iris: '#9575FF',
        gold: '#D9A85B',
        line: '#22242F',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        label: '0.22em',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -5%, 0) scale(1.12)' },
        },
        drift2: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1.06)' },
          '50%': { transform: 'translate3d(-5%, 4%, 0) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          to: { transform: 'rotate(-360deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.9' },
        },
        scrollCue: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        drift2: 'drift2 28s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite',
        'spin-slow': 'spinSlow 90s linear infinite',
        'spin-reverse': 'spinReverse 120s linear infinite',
        'pulse-soft': 'pulseSoft 4.5s ease-in-out infinite',
        'scroll-cue': 'scrollCue 2.6s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};
