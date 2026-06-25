import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F5",
        cream: "#F5F0E8",
        charcoal: "#2D2D2D",
        slate: "#5C5C5C",
        gold: {
          DEFAULT: "#B8956A",
          light: "#D4BC96",
          deep: "#8B6F47",
        },
        beige: {
          DEFAULT: "#EDE6DA",
          light: "#F7F3ED",
          deep: "#DDD4C4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
