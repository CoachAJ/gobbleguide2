/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#f4257b",
        "brand-blue": "#0ea5e9", // Adding a vibrant blue for the secondary brand color
        "background-light": "#f8f5f7",
        "background-dark": "#221017",
      },
      fontFamily: {
        "display": ["Plus Jakarta Sans", "sans-serif"]
      },
      borderRadius: { "DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "2xl": "2rem", "full": "9999px" },
    },
  },
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
}
