/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electricBlue: "#00BFFF",
        accent: "#38bdf8", // sky-400 or your custom
        primary: "#0ea5e9", // sky-500 or your custom
        background: "#1F1F1F", // deep ash/metallic bg
        foreground: "#E0E0E0", // light gray text
        primary: "#A0A0A0", // metallic silver
        accent: "#8C9BA5", // cool accent gray-blue
        slateGray: "#2C2C2C", // dark ash
        coolGray: "#B0B8C1",
        // Using CSS variables for background/foreground for full control
        background: "var(--background)",
        foreground: "var(--foreground)",
        nav: "var(--nav-bg)",
        card: "var(--card-bg)",
        cardText: "var(--card-text)",

        // Custom visual palette
        primary: "#4682B4", // Steel Blue
        secondary: "#C0C0C0", // Silver
        accent: "#8C9BA5", // Cool Gray
        ash: "#B0BEC5", // Ash
        metallic: "#4B4B4B", // Metallic Gray
        slateGray: "#2E2E2E", // Slate Gray
        white: "#ffffff",
        black: "#0a0a0a",

        // Optional for gradients
        gradientFrom: "#4682B4", // Steel Blue
        gradientTo: "#C0C0C0", // Silver
      },
      fontFamily: {
        Monterch_Serif: ["'Marcellus'", "serif"],  // or closest match if Monterch not available
        Montserrat: ["Montserrat", "sans-serif"],
        Open_Sans: ["Open Sans", "sans-serif"],
      },
    },
  },
  darkMode: "class", // Use class-based dark mode (e.g., <body class="dark">)
  plugins: [],
};
