import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--c-bg)",
        base2: "var(--c-bg2)",
        surface: "var(--c-surface)",
        ink: "var(--c-text)",
        muted: "var(--c-muted)",
        gold: "var(--c-gold)",
        gold2: "var(--c-gold2)",
        steel: "var(--c-steel)",
        teal: "var(--c-teal)",
        clay: "var(--c-clay)",
        line: "var(--c-line)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-vazir)", "var(--font-noto-sans-sc)", "system-ui", "sans-serif"],
        display: ["var(--font-marcellus)", "var(--font-vazir)", "var(--font-noto-serif-sc)", "serif"],
        vazir: ["var(--font-vazir)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      keyframes: {
        spin: { to: { transform: "rotate(360deg)" } },
        beat: { "0%": { transform: "scale(1)", opacity: "0.8" }, "100%": { transform: "scale(3.2)", opacity: "0" } },
        scrolldot: { "0%": { opacity: "0", transform: "translate(-50%,0)" }, "40%": { opacity: "1" }, "100%": { opacity: "0", transform: "translate(-50%,12px)" } },
      },
      animation: {
        "spin-slow": "spin 60s linear infinite",
        "spin-rev": "spin 60s linear infinite reverse",
        beat: "beat 2.4s ease-out infinite",
        scrolldot: "scrolldot 1.8s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
