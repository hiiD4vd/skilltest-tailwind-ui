/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}",
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary1: '#114631',
        primary2: '#d8b49e',
        primary3: '#e1e1e1',
        'border-color': '#d1d5db',
        'bg-color': '#f9f9f9',
        'bg-green': '#0c3524',
      },
      fontFamily: {
        sans: ['Satoshi', 'sans-serif'],
      }
    },
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
