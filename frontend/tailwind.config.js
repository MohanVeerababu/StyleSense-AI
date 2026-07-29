/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
          gold: '#D4AF37',
          rose: '#F43F5E',
        },
        dark: {
          bg: '#0B0F17',
          card: '#131927',
          border: '#1E293B',
          accent: '#1F293D',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(139, 92, 246, 0.3)',
        'glow-gold': '0 0 25px -5px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
}
