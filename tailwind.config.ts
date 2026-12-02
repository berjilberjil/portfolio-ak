import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hex (not var()) so opacity modifiers like bg-paper/85 work.
        // Keep in sync with the CSS variables in globals.css.
        paper: { DEFAULT: "#edeff5", 2: "#e1e4ee" },
        ink: { DEFAULT: "#15173d", soft: "#4a4d72" },
        cobalt: "#3b4bff",
        tomato: "#ff5a36",
        sun: "#ffc93c",
        mint: "#19b98c",
      },
    },
  },
  plugins: [],
};

export default config;
