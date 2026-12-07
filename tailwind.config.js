/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        surface: {
          dark: '#090d16',
          card: '#0f1624',
          elevated: '#141d2f',
        },
      },
      boxShadow: {
        glow: '0 0 32px -8px rgba(34, 211, 238, 0.25)',
        'glow-strong': '0 0 40px -6px rgba(34, 211, 238, 0.4)',
      },
    },
  },
  plugins: [],
};
