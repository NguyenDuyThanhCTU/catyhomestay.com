import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        p: "240px",
        d: "1024px",
        lg: "1650px",
      },
      colors: {
        primary: "#d4a373", // Màu vàng nâu gỗ (ước lượng từ ảnh)
        secondary: "#faedcd", // Màu kem nền
        dark: "#333333",
        accent: "#606c38", // Màu xanh lá cây
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"], // Dùng cho tiêu đề
        sans: ["var(--font-inter)", "sans-serif"], // Dùng cho nội dung
      },
      width: {
        default: "1200px",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
export default config;
