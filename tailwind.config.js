/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        love: {
          50: '#fff0f3',
          100: '#ffe0e6',
          200: '#ffc2cc',
          300: '#ff94a8',
          400: '#ff5c7c',
          500: '#ff2957',
          600: '#f00b3e',
          700: '#cb042d',
          800: '#aa072a',
          900: '#8f0a28',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        cursive: ['Dancing Script', 'cursive'],
      }
    },
  },
  plugins: [],
}
