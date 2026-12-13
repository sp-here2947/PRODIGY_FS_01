/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F2EA",
        "ivory-card": "#FAF8F3",
        charcoal: "#242923",
        forest: {
          DEFAULT: "#315747",
          dark: "#264438",
          light: "#3D6A57",
        },
        terracotta: {
          DEFAULT: "#C4775B",
          soft: "#D5967F",
          dark: "#A85F45",
        },
        stone: {
          DEFAULT: "#D9D3C7",
          light: "#E7E2D8",
          dark: "#B8B0A0",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "Cambria", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 12px 32px -12px rgba(36, 41, 35, 0.08)",
        "editorial-sm": "0 4px 16px -6px rgba(36, 41, 35, 0.06)",
      },
    },
  },
  plugins: [],
};
