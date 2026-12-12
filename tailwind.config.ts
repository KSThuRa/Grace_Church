import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: v("bg"),
        card: v("card"),
        fg: v("fg"),
        muted: v("muted"),
        line: v("line"),
        brand: {
          50: "#eef2ff", 100: "#e0e7ff", 200: "#c7d2fe", 300: "#a5b4fc", 400: "#818cf8",
          500: "#6366f1", 600: "#4f46e5", 700: "#4338ca", 800: "#3730a3", 900: "#1e1b4b", 950: "#0f0d2e",
        },
        gold: { 300: "#f6d98a", 400: "#e9c46a", 500: "#d4a24c", 600: "#b8862f" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-16px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        glow: { "0%,100%": { opacity: ".5" }, "50%": { opacity: "1" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        glow: "glow 4s ease-in-out infinite",
        "spin-slow": "spinSlow 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
