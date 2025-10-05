/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        hd1: '90px',
        hd2: '44px',
        hd3: '32px',
        p1: '24px',
        p2: '18px',
        p3: '16px',
        p4: '14px',
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      colors: {
        primary: "#4299ff", // 💙 Your original color
        secondary: "#1a1a1a", // 🖤 Your original color
        background: "#0d0d0d", // optional override
        foreground: "#ffffff",
        border: "#2a2a2a",
        input: "#2a2a2a",
        ring: "#4299ff",
        destructive: "#ef4444", // Tailwind red-500
        muted: "#6b7280", // Tailwind gray-500
        accent: "#4299ff",
        card: "#1f1f1f",
        popover: "#1f1f1f",
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#fff",
            a: {
              color: "#4299ff",
              "&:hover": {
                color: "#3182f6",
              },
            },
            h1: { color: "#fff" },
            h2: { color: "#fff" },
            h3: { color: "#fff" },
            h4: { color: "#fff" },
            strong: { color: "#fff" },
            code: { color: "#fff" },
            blockquote: {
              color: "#d1d5db",
              borderLeftColor: "#4299ff",
            },
          },
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("tailwind-scrollbar"),
    require("tailwindcss-animate"),
  ],
};
