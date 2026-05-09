/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0b1e",
        card: "rgba(255, 255, 255, 0.03)",
        accent: {
          primary: "#6366f1",
          secondary: "#8b5cf6",
          success: "#10b981",
          danger: "#ef4444",
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [
    function ({ addComponents, addBase, theme }) {
      addBase({
        body: {
          backgroundColor: theme("colors.background"),
          color: theme("colors.slate.200"),
          "-webkit-font-smoothing": "antialiased",
          "-moz-osx-font-smoothing": "grayscale",
        },
      });
      addComponents({
        ".glass": {
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          boxShadow: theme("boxShadow.2xl"),
        },
        ".glass-card": {
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          borderRadius: theme("borderRadius.2xl"),
          padding: theme("padding.6"),
          transitionProperty: "all",
          transitionDuration: "300ms",
          "&:hover": {
            borderColor: "rgba(255, 255, 255, 0.1)",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
          },
        },
        ".btn-primary": {
          paddingLeft: theme("padding.4"),
          paddingRight: theme("padding.4"),
          paddingTop: theme("padding.2"),
          paddingBottom: theme("padding.2"),
          backgroundColor: theme("colors.accent.primary"),
          borderRadius: theme("borderRadius.lg"),
          fontWeight: theme("fontWeight.medium"),
          transitionProperty: "all",
          transitionDuration: "200ms",
          boxShadow: "0 10px 15px -3px rgba(99, 102, 241, 0.2)",
          "&:hover": {
            backgroundColor: "rgba(99, 102, 241, 0.9)",
          },
          "&:active": {
            transform: "scale(0.95)",
          },
        },
      });
    },
  ],
};
