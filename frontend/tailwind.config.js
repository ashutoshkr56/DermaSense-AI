/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Core palette — Blue, White, Teal
        brand: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#bcddff",
          300: "#8ec7ff",
          400: "#59a6ff",
          500: "#2f83f7",
          600: "#1a64e6",
          700: "#164fc4",
          800: "#18429e",
          900: "#193b7d",
        },
        teal: {
          50: "#eafbf8",
          100: "#cdf4ec",
          200: "#9fe8dc",
          300: "#66d6c6",
          400: "#33bcac",
          500: "#17a294",
          600: "#0e8278",
          700: "#0f6862",
          800: "#105350",
          900: "#114643",
        },
        ink: {
          DEFAULT: "#0f1729",
          soft: "#3b4453",
          muted: "#6b7484",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f7fafd",
          border: "#e8eef5",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "20px",
        xl3: "24px",
        xl4: "28px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16, 42, 80, 0.04), 0 8px 24px rgba(16, 42, 80, 0.06)",
        "soft-lg": "0 4px 12px rgba(16, 42, 80, 0.06), 0 24px 60px rgba(16, 42, 80, 0.10)",
        glow: "0 12px 40px rgba(47, 131, 247, 0.18)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #2f83f7 0%, #17a294 100%)",
        "gradient-soft": "linear-gradient(180deg, #f7fafd 0%, #ffffff 100%)",
        "gradient-hero":
          "radial-gradient(1200px 600px at 80% -10%, #d9ecff 0%, rgba(217,236,255,0) 60%), radial-gradient(900px 500px at 0% 10%, #cdf4ec 0%, rgba(205,244,236,0) 55%)",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
}
