/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}", // escanea todos tus componentes y páginas
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#D32F2F",
          yellow: "#FBC02D",
          dark: "#1A1A1A",
          light: "#FAFAFA",
        },
      },
    },
  },
  plugins: [],
}
