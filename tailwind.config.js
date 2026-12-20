import { COLORS } from "./src/common/constants/colors.ts";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: COLORS,
      fontFamily: {
        sans: ['"Source Sans 3"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Bebas", "Impact", "sans-serif"],
      },
      borderRadius: {
        plate: "1.5rem",
        control: "0.75rem",
        cta: "999px",
      },
    },
  },
  plugins: [],
};
