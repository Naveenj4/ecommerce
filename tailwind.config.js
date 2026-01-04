/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          50: '#ecfdf5', // ultra light emerald
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981', // primary emerald
          600: '#059669',
          700: '#047857', // deep emerald
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22', // almost black green
        },
        'accent': {
          50: '#fffbf0',
          100: '#fef5d6',
          200: '#fde8aa',
          300: '#fcd573',
          400: '#fabb3e',
          500: '#f69e16',
          600: '#d97d0d',
          700: '#b45d0b',
          800: '#924810',
          900: '#793c12',
          950: '#451e06',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
