/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'love-light': '#ffe4e1', // Misty Rose
        'love-primary': '#ff6b81', // Watermelon
        'love-secondary': '#ff4757', // Watermelon Dark
        'love-dark': '#2f3542',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Merriweather', 'serif'],
        'cursive': ['Dancing Script', 'cursive'],
      }
    },
  },
  plugins: [],
}
