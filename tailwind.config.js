/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0a0b",
          900: "#121214",
          800: "#1a1a1e",
          700: "#26262c",
        },
        ivory: {
          50: "#faf8f3",
          100: "#f4f1ea",
          200: "#e8e2d6",
          300: "#d8cfbd",
        },
        stone: {
          400: "#a39e92",
          500: "#837e72",
          600: "#645f55",
        },
        beige: {
          200: "#e3d8c4",
          300: "#d4c5a9",
          400: "#c2b091",
        },
        gold: {
          400: "#c9a86a",
          500: "#b8965a",
          600: "#a07e44",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.25em",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-in": "fadeIn 1s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
