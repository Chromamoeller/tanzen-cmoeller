/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Ballsaal bei Nacht: tiefes Schwarz-Aubergine, Elfenbein, Champagner-Gold, Weinrot
        night: {
          DEFAULT: '#0F0C10',
          soft: '#17131A',
          raise: '#1F1A22',
        },
        ivory: {
          DEFAULT: '#F2EADC',
          soft: '#C9BFB0',
          mute: '#8D8478',
        },
        gold: {
          DEFAULT: '#C9A86A',
          light: '#E3CB98',
          deep: '#9C7F45',
        },
        wine: {
          DEFAULT: '#7E1D2E',
          light: '#B0364C',
          deep: '#3A0E17',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out',
        slowZoom: 'slowZoom 2.4s cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [],
};
