/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './*/index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EC',
        ink: { DEFAULT: '#17213A', soft: '#4A5268', deep: '#0F172B' },
        tangerine: '#FF6B3D',
        butter: '#FFD45C',
        mint: '#A6E6C8',
        lilac: '#CDBDFF',
        rose: '#FFC9C2',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
