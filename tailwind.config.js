/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // ── Color system tied entirely to CSS variables ──
      colors: {
        primary:    "var(--primary-color)",
        secondary:  "var(--secondary-color)",
        accent:     "var(--accent-color)",
        warm:       "var(--warm-color)",
        muted:      "var(--muted-color)",
        surface:    "var(--surface-color)",
        bg:         "var(--background-color)",
        foreground: "var(--text-color)",
        textLight:  "var(--text-light)",
      },

      // ── Font families ──
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body:    ["Lora", "serif"],
        sans:    ["DM Sans", "sans-serif"],
      },

      // ── Organic blob border-radius ──
      borderRadius: {
        blob:  "60% 40% 70% 30% / 50% 60% 40% 50%",
        blob2: "40% 60% 30% 70% / 60% 40% 50% 50%",
        blob3: "50% 50% 40% 60% / 40% 60% 50% 50%",
      },

      // ── Keyframes ──
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%":     { transform: "translateY(-14px)" },
        },
        floatR: {
          "0%,100%": { transform: "translateY(0px) rotate(3deg)" },
          "50%":     { transform: "translateY(-10px) rotate(-3deg)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        fadeUp: {
          "0%":   { opacity: 0, transform: "translateY(30px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        pulse2: {
          "0%,100%": { opacity: 0.7, transform: "scale(1)" },
          "50%":     { opacity: 1,   transform: "scale(1.08)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(-4deg)" },
          "50%":     { transform: "rotate(4deg)" },
        },
      },

      // ── Animation shortcuts ──
      animation: {
        float:   "float 4s ease-in-out infinite",
        floatR:  "floatR 5s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        fadeUp:  "fadeUp .7s ease both",
        pulse2:  "pulse2 3s ease-in-out infinite",
        wiggle:  "wiggle 2s ease-in-out infinite",
      },

      // ── Extended spacing for breathing room ──
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },

      // ── Box shadows with brand tones ──
      boxShadow: {
        soft:  "0 8px 30px rgba(201,123,110,.15)",
        card:  "0 16px 40px rgba(138,90,109,.18)",
        lift:  "0 28px 60px rgba(138,90,109,.20)",
        glow:  "0 0 40px rgba(201,123,110,.30)",
      },
    },
  },
  plugins: [],
};
