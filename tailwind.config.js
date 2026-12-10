/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        espresso: {
          950: "#140D0A",
          900: "#1F140F",
          800: "#2E1E17",
          700: "#4A3226",
        },
        latte: {
          100: "#F7F3EE",
          200: "#E6DCD1",
          300: "#D4C2B0",
        },
        gold: {
          400: "#D4AF37",
          500: "#B8924A",
        },
      },
    },
  },
  plugins: [],
};
