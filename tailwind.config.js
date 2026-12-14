/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: "#142B24",
          light: "#1B3830",
        },
        deep: {
          DEFAULT: "#294438",
          light: "#325547",
        },
        cream: "#F2EBDD",
        gold: {
          DEFAULT: "#EBD7A8",
          deep: "#D9BE7E",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        arabic: ["Amiri", "serif"],
      },
    },
  },
  plugins: [],
};
