import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17251F",
        forest: "#174D3B",
        mint: "#E5F2E9",
        paper: "#F8FAF7",
        lime: "#C9E86A",
      },
      boxShadow: {
        soft: "0 12px 40px rgba(23, 37, 31, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
