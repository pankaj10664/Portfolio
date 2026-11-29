import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Arial", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"]
      },
      colors: {
        ink: "#090b10",
        panel: "#11151e",
        line: "rgba(255,255,255,.09)",
        muted: "#9ba5b5",
        accent: "#a3e635"
      },
      boxShadow: {
        glow: "0 0 70px rgba(163,230,53,.10)"
      }
    }
  },
  plugins: []
};
export default config;
