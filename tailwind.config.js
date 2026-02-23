/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'navy': {
          DEFAULT: '#0A2647',
          dark: '#051728',
          light: '#144272',
        },
        'gold': {
          DEFAULT: '#C5A572',
          dark: '#A68B5B',
          light: '#D4BA8E',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
