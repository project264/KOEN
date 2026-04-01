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
        koen: {
          black: "#0A0A0A",
          charcoal: "#1A1A1A",
          graphite: "#2C2C2C",
          slate: "#3D3D3D",
          ash: "#6B6B6B",
          silver: "#A8A8A8",
          mist: "#E8E8E8",
          white: "#F8F8F6",
          gold: "#C8A96E",
          "gold-light": "#E5C98A",
          "gold-dark": "#A68A4A",
          earth: "#4A3728",
          bark: "#2E2318",
          moss: "#2A3A2E",
          forest: "#1C2B1F",
          stone: "#6B5E52",
          sand: "#C4B49A",
          cream: "#F2EDE6",
        },
        landworks: {
          primary: "#1C2B1F",
          secondary: "#2A3A2E",
          accent: "#4A7C59",
          highlight: "#6B9B7A",
          dark: "#0F1A12",
          muted: "#3D5045",
        },
        outdoor: {
          primary: "#1A1410",
          secondary: "#2E2318",
          accent: "#C8A96E",
          highlight: "#E5C98A",
          dark: "#0A0805",
          muted: "#5C4A3A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
        "10xl": ["10rem", { lineHeight: "1" }],
        "12xl": ["12rem", { lineHeight: "1" }],
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      letterSpacing: {
        "widest-xl": "0.3em",
        "widest-2xl": "0.5em",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "800": "800ms",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "noise": "url('/images/noise.png')",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        "gold": "0 0 40px rgba(200, 169, 110, 0.15)",
        "gold-lg": "0 0 80px rgba(200, 169, 110, 0.2)",
        "inner-dark": "inset 0 2px 20px rgba(0,0,0,0.4)",
        "card": "0 4px 40px rgba(0,0,0,0.08)",
        "card-hover": "0 12px 60px rgba(0,0,0,0.15)",
        "elevated": "0 20px 80px rgba(0,0,0,0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
