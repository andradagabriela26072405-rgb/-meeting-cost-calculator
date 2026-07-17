/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: { glow: '0 0 55px rgba(34, 197, 94, 0.14)' },
    },
  },
  plugins: [],
}
