/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF7EF",
        forest: { DEFAULT: "#1F4D3A", light: "#2E6B50", dark: "#153627" },
        tomato: "#E4572E",
        sage: "#A8C3A0",
        charcoal: "#232323",
        gold: "#D9A441",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: { card: "0.375rem" },
    },
  },
  plugins: [],
};
