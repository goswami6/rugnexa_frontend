/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burnt: "#8A4A2F",
        terracotta: "#B66A4E",
        olive: "#6B5A39",
        tealdeep: "#2E4A4D",
        cream: "#F2E8D5",
        charcoal: "#3B2F2F",
      },
    },
  },
  plugins: [],
};
