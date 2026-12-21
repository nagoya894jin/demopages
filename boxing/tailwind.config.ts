/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070707",
          900: "#0c0c0f",
          800: "#15151a",
          700: "#1f1f26",
        },
        bone: "#f3efe6",
        chalk: "#e9e5d8",
        // Single accent hue — toxic spray-can orange
        spray: {
          DEFAULT: "#ff4d1c",
          400: "#ff6a3d",
          500: "#ff4d1c",
          600: "#e63a0b",
        },
        acid: "#d6ff3a",
        rust: "#8a2a0c",
      },
      fontFamily: {
        display: ['"Bungee"', '"Dela Gothic One"', "Impact", "sans-serif"],
        stencil: ['"Stardos Stencil"', '"Dela Gothic One"', "Impact", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Zen Kaku Gothic New"', "ui-monospace", "monospace"],
        sans: ['"Zen Kaku Gothic New"', '"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1831px",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      keyframes: {
        sprayIn: {
          "0%": { opacity: "0", filter: "blur(8px)", transform: "translateY(10px) rotate(-1deg)" },
          "100%": { opacity: "1", filter: "blur(0)", transform: "translateY(0) rotate(0)" },
        },
        scrollX: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "45%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        dripGrow: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "100%": { transform: "scaleY(1)", transformOrigin: "top" },
        },
      },
      animation: {
        sprayIn: "sprayIn 0.9s cubic-bezier(.2,.7,.2,1) both",
        scrollX: "scrollX 40s linear infinite",
        flicker: "flicker 3s ease-in-out infinite",
        dripGrow: "dripGrow 1.2s ease-out both",
      },
    },
  },
  plugins: [],
};