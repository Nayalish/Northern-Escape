/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#d4af37",
          light: "#f3e5ab",
          dark: "#aa8c2c",
        },
        "emerald-accent": "#10b981",
        "emerald-dark": "#064e3b",
        "dark-bg": "#0b0f12",
        "dark-card": "#12181d",
        "dark-card-hover": "#1b232a",
        "dark-border": "#1e293b",
        "accent-amber": "#f59e0b",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
    },
  },
  plugins: [],
}
