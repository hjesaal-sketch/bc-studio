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
        bg: "#fbfaf7",
        ink: "#0d0d0d",
        mute: "#5c5c58",
        line: "#d9d6cf",
        wall: "#e7e4dd",
        sage: "#5f6b45",
      },
      fontFamily: {
        serif: ["var(--font-instrument)", "Instrument Serif", "Georgia", "serif"],
        sans: ["var(--font-inter-tight)", "Inter Tight", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        label: "0.22em",
      },
      fontSize: {
        "hero": "clamp(70px, 10vw, 170px)",
      },
    },
  },
  plugins: [],
};

export default config;
