/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        surface: {
          950: '#050505',
          900: '#0a0a0a',
          850: '#121212',
          800: '#171717',
          700: '#262626',
        },
      },
      boxShadow: {
        sharp: '0 8px 30px -12px rgba(0, 0, 0, 0.16)',
        'sharp-dark': '0 10px 35px -12px rgba(255, 255, 255, 0.08)',
      },
      animation: {
        fadeInUp: 'fadeInUp 0.55s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
