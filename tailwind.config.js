const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/App.jsx", "./src/site/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: v("ink"),
        paper: v("paper"),
        gray: Object.fromEntries(
          [50, 100, 200, 300, 400, 500, 600, 700].map((n) => [n, v(`gray-${n}`)])
        ),
      },
      fontFamily: {
        sans: ["Geist", "Inter", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "monospace"],
      },
    },
  },
};
