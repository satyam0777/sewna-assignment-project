/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sewna-green': '#00b67f',
        'sewna-dark': '#1a1a1a',
      },
    },
  },
  plugins: [],
}

