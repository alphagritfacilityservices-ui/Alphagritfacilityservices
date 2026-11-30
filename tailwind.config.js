/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-ink':   '#0B2A3A',
        'fresh-teal': '#19B8A6',
        'mist':       '#EAF6F4',
        'spark':      '#FFC53D',
        'deep-teal':  '#0E8577',
        'ink-light':  '#1E3E50',
        'slate-body': '#475569',
        'slate-light':'#94A3B8',
        'border-col': '#E2EEF0',
      },
      fontFamily: {
        sans:    ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'card':  '0 2px 20px rgba(11,42,58,0.07)',
        'card-hover': '0 8px 40px rgba(11,42,58,0.13)',
        'teal':  '0 4px 24px rgba(25,184,166,0.25)',
      },
    },
  },
  plugins: [],
}
