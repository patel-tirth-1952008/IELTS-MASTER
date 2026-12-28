/** @type {import('tailwindcss').Config} */
// Colours are roles, not shades. Each one is a CSS variable with a light and a
// dark value in globals.css, so components never need a dark: variant.
const role = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      colors: {
        page: role("page"),
        card: role("card"),
        tint: role("tint"),
        line: role("line"),
        field: role("field"),
        ink: role("ink"),
        body: role("body"),
        muted: role("muted"),
        brand: role("brand"),
        "brand-soft": role("brand-soft"),
        good: role("good"),
        "good-soft": role("good-soft"),
        bad: role("bad"),
        "bad-soft": role("bad-soft"),
      },
    },
  },
  plugins: [],
};
