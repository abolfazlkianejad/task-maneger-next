/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./**/*.stories.{js,ts,jsx,tsx}",
  ],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        primary: "var(--btn-primary)",
        danger: "var(--btn-danger)",
        success: "var(--btn-success)",
        background: "rgb(var(--background) / <alpha-value>)",
      },
    },
  },

  plugins: [],
};
