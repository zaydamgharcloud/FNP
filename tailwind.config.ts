import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: "#FFFFFF",
          blue: "#1B4F8A",
          "blue-dark": "#123868",
          "blue-light": "#2E6BB3",
          grey: "#6B7280",
          "grey-dark": "#374151",
          "grey-light": "#F3F4F6",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 40px rgba(27, 79, 138, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
