import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E0E10",
        charcoal: "#2C2C30",
        paper: "#F8F7F4",
        mist: "#EEEDE8",
        copper: {
          50: "#FBF3EC",
          100: "#F1E4D3",
          200: "#E4C6A0",
          300: "#D9A876",
          400: "#C68F54",
          500: "#B5733A",
          600: "#9C5E2C",
          700: "#7A4821",
          800: "#5C3618",
        },
        pine: {
          500: "#2F4A3D",
          600: "#23362C",
          700: "#192620",
        },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        lg: "14px",
        xl: "20px",
        full: "9999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(14,14,16,0.04), 0 8px 24px rgba(14,14,16,0.06)",
        lift: "0 12px 32px rgba(14,14,16,0.12)",
      },
      maxWidth: {
        content: "1320px",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-468px 0" },
          "100%": { backgroundPosition: "468px 0" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        ringSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        floatY: "floatY 6s ease-in-out infinite",
        ringSpin: "ringSpin 60s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
