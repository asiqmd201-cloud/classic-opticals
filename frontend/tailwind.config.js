/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Design tokens for Classic Opticals - a boutique optical brand.
        ink: "#152238", // deep navy - primary text & headings
        parchment: "#FBF8F2", // warm ivory background
        brass: "#B4884B", // warm brass/gold accent (lens rim gold)
        bottle: "#28433A", // deep bottle-green - secondary/CTA
        clay: "#C6613F", // warm accent for discounts/alerts
        mist: "#E7E2D6", // soft neutral for borders/cards
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 2px 24px -8px rgba(21, 34, 56, 0.18)",
      },
      borderRadius: {
        lens: "999px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
