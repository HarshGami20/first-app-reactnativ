/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./index.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        background: {
          light: '#FAF8F2',
          dark: '#0f0f0f',
        },
        text: {
          light: '#11181C',
          dark: '#ECEDEE',
        },
      },
    },
  },
  plugins: [],
};

