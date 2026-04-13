import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        whatsapp: {
          bg: "#ECE5DD",
          out: "#DCF8C6",
          in: "#FFFFFF",
          header: "#075E54",
          accent: "#25D366",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
