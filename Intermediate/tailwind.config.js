/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F6F3EC',
        forest: {
          DEFAULT: '#183C32',
          light: '#245245',
          dark: '#102922',
        },
        gold: {
          DEFAULT: '#C5A46D',
          light: '#D8BE90',
          dark: '#A68752',
        },
        beige: {
          DEFAULT: '#E9E2D6',
          light: '#F1ECE2',
          dark: '#D8CEBC',
        },
        charcoal: {
          DEFAULT: '#242424',
          muted: '#59564F',
          subtle: '#7B776E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        brand: '0.28em',
        wideLabel: '0.14em',
      },
      boxShadow: {
        soft: '0 10px 35px -12px rgba(24, 60, 50, 0.08)',
        elevated: '0 24px 60px -18px rgba(24, 60, 50, 0.14)',
        drawer: '-20px 0 60px -15px rgba(16, 41, 34, 0.18)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
