import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#183A5A",
        bluebrand: "#1E4268",
        teal: "#159D90",
        softteal: "#21B8A8",
        lightbg: "#F7F9FB",
        ink: "#1F2937",
        muted: "#64748B"
      },
      fontFamily: {
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        sans: ["Aptos", "Avenir Next", "Segoe UI", "Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
