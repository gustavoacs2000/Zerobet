import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f7faf9",
        ink: "#17201c",
        muted: "#63706a",
        line: "#dce6e1",
        calm: "#0f8a8a",
        "calm-soft": "#d8f1ee",
        coral: "#e76f51",
        sun: "#f4b860",
        leaf: "#7aa95c"
      },
      boxShadow: {
        soft: "0 14px 40px rgba(23, 32, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
