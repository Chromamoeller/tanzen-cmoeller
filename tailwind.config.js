/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F1EA',
        sand: '#ECE3D6',
        ink: {
          DEFAULT: '#1C1614',
          soft: '#5C524D',
          mute: '#8A7F78',
        },
        wine: {
          DEFAULT: '#7A1F2B',
          deep: '#4B111A',
          night: '#2A0A10',
          light: '#A8424F',
        },
        gold: {
          DEFAULT: '#B08D57',
          light: '#D9C29A',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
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
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        fadeIn: 'fadeIn 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
