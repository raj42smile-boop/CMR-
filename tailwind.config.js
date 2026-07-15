/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        love: {
          light: '#ffe4e6',
          DEFAULT: '#f43f5e',
          dark: '#be123c',
        }
      },
      fontFamily: {
        romantic: ['Pacifico', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
