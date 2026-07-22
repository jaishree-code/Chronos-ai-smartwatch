/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0a0a0b',
          900: '#121214',
          800: '#1a1a1d',
          700: '#25252a',
          600: '#333338',
        },
        gold: {
          400: '#e6c55d',
          500: '#d4af37',
          600: '#b8932b',
          700: '#9a7a22',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
