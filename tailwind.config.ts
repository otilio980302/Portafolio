import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d10",
        graphite: "#14171c",
        steel: "#20252c",
        mist: "#e8edf2",
        muted: "#9aa6b2",
        signal: "#4fd1c5",
        copper: "#d59b5b",
        moss: "#9fbc7f",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.32)",
      },
    },
  },
  plugins: [],
};

export default config;
