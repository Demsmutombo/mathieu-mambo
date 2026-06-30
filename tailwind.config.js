/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#007bff',
          dark: '#0056b3',
          light: '#e7f1ff',
        },
        page: {
          DEFAULT: '#f8f9fa',
          dark: '#232736',
        },
      },
      fontFamily: {
        sans: ['Roboto', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Raleway', 'Roboto', 'sans-serif'],
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'hero-zoom': 'heroZoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        heroZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-primary',
    'bg-primary-dark',
    'bg-primary-light',
    'bg-primary/10',
    'bg-primary/20',
    'text-primary',
    'border-primary',
    'hover:bg-primary-dark',
    'hover:text-primary',
    'font-display',
    'animate-blink',
    'dark:bg-gray-800',
    'dark:bg-gray-800/60',
    'dark:bg-gray-900/50',
    'dark:bg-gray-950',
    'dark:text-gray-100',
    'dark:text-gray-200',
    'dark:text-gray-300',
    'dark:text-gray-400',
    'dark:border-gray-700',
    'dark:border-gray-800',
  ],
}
