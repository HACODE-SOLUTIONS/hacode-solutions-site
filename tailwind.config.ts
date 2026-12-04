import type { Config } from "tailwindcss";

const config: Config = {
  // Class strategy only. The site is always dark and does not follow the OS theme.
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#8B5CF6",
          black: "#0A0A0B",
          darker: "#000000",
          gray: "#1A1A1B",
          border: "#262626",
          // Logo slab colors. Used by the contact page ambient mark.
          slab: "#7448FF",
          cyan: "#5EC2FF",
        },
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translate3d(0, 18px, 0)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        slab: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -9px, 0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(7%, 5%, 0)" },
        },
        "drift-alt": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(-6%, -7%, 0)" },
        },
        "grid-breathe": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        pop: {
          "0%": { opacity: "0", transform: "scale(0.72)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "spin-once": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        draw: {
          "0%": { opacity: "0", transform: "scaleX(0)" },
          "100%": { opacity: "1", transform: "scaleX(1)" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        slab: "slab 5.5s ease-in-out infinite",
        drift: "drift 16s ease-in-out infinite",
        "drift-alt": "drift-alt 18s ease-in-out infinite",
        "grid-breathe": "grid-breathe 7s ease-in-out infinite",
        pop: "pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both",
        "spin-once": "spin-once 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        draw: "draw 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
