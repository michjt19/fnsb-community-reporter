import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B3A6B",
        surface: "#F5F7FA",
        accent: "#E8B84B",
      },
    },
  },
  plugins: [],
};

export default config;
