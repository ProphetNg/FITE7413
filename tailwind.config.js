/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#1e293b',
        background: '#0b0c10',
        card: '#1f2937',
        accent: '#22d3ee'
      }
    },
  },
  plugins: [],
}
