/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        condensed: ["'Barlow Condensed'", 'sans-serif'],
        sans: ["'Barlow'", 'sans-serif'],
      },
      colors: {
        navy: '#385E75',
        teal: '#82AEB7',
        'teal-light': '#b8d4da',
        dark: '#1a2f3a',
        'off-white': '#f4f7f8',
        'gray-100': '#e8eef1',
        'gray-300': '#b0c4cd',
        'gray-500': '#6b8a96',
        'gray-700': '#3d5a66',
        gold: '#c9a84c',
        green: '#4caf82',
        red: '#e05252',
        orange: '#e08a52',
      },
    },
  },
  plugins: [],
};
