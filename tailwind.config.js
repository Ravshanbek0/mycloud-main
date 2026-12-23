import defaultTheme from "tailwindcss/defaultTheme";

/**
 * MyCloud landing — mijoz kabineti bilan bir xil dizayn tizimi
 * (brand / accent / logo ranglari, Inter shrifti, soyalar).
 */
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        brand: {
          50: "#eef4ff", 100: "#dce7fe", 200: "#bacffd", 300: "#8db0fa", 400: "#5b86f5",
          500: "#3366ee", 600: "#2350d6", 700: "#1d41ae", 800: "#1e398a", 900: "#1e336d", 950: "#152044",
        },
        accent: {
          50: "#fff7ed", 100: "#ffedd5", 200: "#fed7aa", 300: "#ffc078", 400: "#ffa94d",
          500: "#ff9933", 600: "#f07c12", 700: "#c75f0c", 800: "#9e4a12", 900: "#803f12",
        },
        logo: "#214263",
        ink: "#070b18",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 3px 0 rgb(15 23 42 / 0.06)",
        pop: "0 12px 32px -8px rgb(15 23 42 / 0.18), 0 4px 8px -4px rgb(15 23 42 / 0.08)",
        glow: "0 0 0 1px rgb(51 102 238 / 0.25), 0 20px 50px -12px rgb(51 102 238 / 0.45)",
        focus: "0 0 0 4px rgb(51 102 238 / 0.15)",
      },
      borderRadius: { xl: "0.875rem", "2xl": "1.125rem", "3xl": "1.5rem" },
      keyframes: {
        "fade-in": { from: { opacity: 0 }, to: { opacity: 1 } },
        "slide-up": { from: { opacity: 0, transform: "translateY(10px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        "scale-in": { from: { opacity: 0, transform: "scale(0.97)" }, to: { opacity: 1, transform: "scale(1)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "pulse-ring": { "0%": { transform: "scale(.9)", opacity: ".7" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out",
        "slide-up": "slide-up 300ms ease-out",
        "scale-in": "scale-in 160ms ease-out",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.2,0.6,0.4,1) infinite",
      },
    },
  },
  plugins: [],
};
