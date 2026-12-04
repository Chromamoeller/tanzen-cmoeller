/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7EE',
        ink: {
          DEFAULT: '#2A1E3B',
          soft: '#5E5470',
          mute: '#8C8399',
        },
        coral: {
          DEFAULT: '#D63F2A',
          bright: '#FF6B57',
          soft: '#FFE3DC',
        },
        sun: {
          DEFAULT: '#FFC23C',
          soft: '#FFF1CC',
        },
        mint: {
          DEFAULT: '#178573',
          bright: '#4CD3B6',
          soft: '#D7F4EC',
        },
        lilac: {
          DEFAULT: '#7A5AF0',
          bright: '#A58BFF',
          soft: '#ECE6FF',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      borderRadius: {
        blob: '2.5rem',
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(42, 30, 59, 0.25)',
        pop: '0 12px 0 -4px rgba(42, 30, 59, 0.12)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spinSlow: {
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        fadeIn: 'fadeIn 0.3s ease-out',
        float: 'float 6s ease-in-out infinite',
        spinSlow: 'spinSlow 18s linear infinite',
      },
    },
  },
  plugins: [],
};
