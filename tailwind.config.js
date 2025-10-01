/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(222, 47%, 11%)",
        muted: "hsl(210, 20%, 98%)",
        border: "hsl(214, 32%, 91%)",
        primary: "hsl(221, 83%, 53%)"
      },
    },
  },
  plugins: [],
};
