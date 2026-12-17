/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#f97316',
          orangeHover: '#ea580c',
          dark: '#0f0f0f',
          surface: '#161616',
          card: '#1a1a1a',
          border: '#2a2a2a',
        }
      }
    },
  },
  plugins: [],
}
