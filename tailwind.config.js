/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        alabaster: '#FAF6F0',
        ink: '#231710',
        cobalt: {
          50: '#FDF8F3',
          100: '#F7EBD9',
          500: '#8B5A2B',
          600: '#6F4521',
          700: '#533115',
        },
        amberish: {
          400: '#E09F5A',
          500: '#C67D38',
          600: '#A45E20',
        },
        obsidian: '#140E0A',
        slatecard: '#1F1611',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
