/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0f",
        panel: "#111117",
        panel2: "#17171f",
        line: "#26262f",
        cyan: "#00f0ff",
        magenta: "#ff2e93",
        amber: "#ffb800",
        mist: "#a7a7b7"
      },
      fontFamily: {
        display: ["Syne", "Space Grotesk", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"]
      },
      boxShadow: {
        cyan: "0 0 32px rgba(0, 240, 255, 0.28)",
        magenta: "0 0 32px rgba(255, 46, 147, 0.28)"
      }
    }
  },
  plugins: []
};
