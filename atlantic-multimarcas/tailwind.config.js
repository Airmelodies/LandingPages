/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#D4D414',
      },
      fontFamily: {
        figtree: ['Figtree', 'sans-serif'],
      },
      maxWidth: {
        '1440': '1440px',
      },
      backdropBlur: {
        'xl': '24px',
      },
    },
  },
  plugins: [],
}
