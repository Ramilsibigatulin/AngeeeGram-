import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#7C5CFF",
      },
    },
  },
  plugins: [],
} satisfies Config;
