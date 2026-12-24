import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      colors: {
        sa: {
          primary: "#13A89E",
          "primary-hover": "#0F8E85",
          "primary-soft": "#EBF7F6",
          bg: "#FFFFFF",
          surface: "#F7F9FA",
          text: "#172B3A",
          muted: "#64748B",
          border: "#E5E9ED",
        },
        brand: {
          50: "#EBF7F6",
          100: "#D1EFEC",
          400: "#24BDB3",
          500: "#13A89E",
          600: "#0F8E85",
          700: "#0C726B",
        },
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
    },
  },
  plugins: [],
};
export default config;
