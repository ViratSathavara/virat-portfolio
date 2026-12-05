import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EFF1EC", card: "#FFFFFF", ink: "#101B17", soft: "#4E5C57",
        rule: "rgba(16,27,23,0.13)", brand: "#F97316", accent: "#C2410C", "accent-deep": "#9A3412",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "80rem" },
    },
  },
  plugins: [],
};
export default config;
