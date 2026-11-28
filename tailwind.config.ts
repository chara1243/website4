import type { Config } from "tailwindcss";

/**
 * Tailwind config for The Environmental Review.
 * Design tokens (parchment / ink / bronze / oxblood / ivory / stone) are
 * ported verbatim from the original magazine site so the visual identity
 * is defined in exactly one place.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#f4f1ea",
        "parchment-dark": "#e8e4d9",
        ink: "#1a1a1a",
        "ink-light": "#2d2d2d",
        bronze: "#8c6a4f",
        "bronze-light": "#a08060",
        oxblood: "#722f37",
        "oxblood-dark": "#5a252c",
        stone: "#8a8a8a",
        "stone-light": "#b5b5b5",
        ivory: "#fffff0",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        spread: "1600px",
      },
      keyframes: {
        loadingPulse: {
          "0%, 100%": { opacity: "0.3", width: "40px" },
          "50%": { opacity: "1", width: "80px" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "loading-pulse": "loadingPulse 2s infinite",
        "fade-up": "fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
