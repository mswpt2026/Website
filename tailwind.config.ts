import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "420px",
      },
      colors: {
        obsidian: "#050505",
        richblack: "#0A0A0A",
        charcoal: "#141414",
        gold: {
          DEFAULT: "#C99A3B",
          champagne: "#E5C16D",
          highlight: "#F5D98A",
          dark: "#8F681E",
          deep: "#5E420E",
        },
        muted: "#A5A5A5",
      },
      fontFamily: {
        display: ["var(--font-oswald)", "var(--font-bebas)", "sans-serif"],
        bebas: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-inter)", "var(--font-montserrat)", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
      backgroundImage: {
        "gold-metallic":
          "linear-gradient(135deg, #9E7223 0%, #C99A3B 25%, #F5D98A 50%, #E5C16D 75%, #B38328 100%)",
        "gold-text":
          "linear-gradient(180deg, #F5D98A 0%, #E5C16D 38%, #C99A3B 75%, #9B7020 100%)",
        "gold-border":
          "linear-gradient(90deg, rgba(201,154,59,0.15) 0%, rgba(229,193,109,0.65) 50%, rgba(201,154,59,0.15) 100%)",
        "obsidian-fade":
          "linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.92) 45%, rgba(5,5,5,0.35) 75%, rgba(5,5,5,0.75) 100%)",
      },
      boxShadow: {
        gold: "0 0 30px -5px rgba(201, 154, 59, 0.28)",
        "gold-lg": "0 0 50px -8px rgba(229, 193, 109, 0.4)",
        "gold-inner": "inset 0 1px 0 0 rgba(245, 217, 138, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;

