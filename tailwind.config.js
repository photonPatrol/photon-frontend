/** @type {import('tailwindcss').Config} */
export default {
  content: ["./main.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "white": "#FFFFFF",
        "light-white": "rgba(255,255,255,0.17)",
      },
    },
  },
  plugins: [],
};
