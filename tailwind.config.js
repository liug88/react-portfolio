/** @type {import('tailwindcss').Config} */

// Design tokens for the portfolio.
// Palette: a deep blue-cooled near-black ground with a NewJeans-inspired
// electric sky-blue as the committed signature color. Authored in OKLCH so
// the ramp stays perceptually even; sRGB hex fallbacks live in index.css.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Ground + elevated surfaces (cooled toward the brand blue, never gray).
        bg: "oklch(0.17 0.020 250)",
        "bg-elevated": "oklch(0.21 0.024 250)",
        surface: "oklch(0.25 0.028 250)",
        line: "oklch(0.32 0.030 250)",

        // Text ramp — body clears WCAG AA with wide margin on bg.
        ink: "oklch(0.93 0.010 240)",
        "ink-strong": "oklch(0.98 0.008 240)",
        muted: "oklch(0.72 0.020 245)",

        // The signature. `blue` is the workhorse accent; the rest are its family.
        blue: {
          DEFAULT: "oklch(0.82 0.130 240)",
          bright: "oklch(0.86 0.140 235)",
          powder: "oklch(0.88 0.060 240)",
          deep: "oklch(0.62 0.150 250)",
        },
      },
      fontFamily: {
        // Expressive grotesque for display, engineered sans for body,
        // bitmap face for the Y2K seasoning (labels / marks only).
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Geist"', "system-ui", "sans-serif"],
        pixel: ['"Silkscreen"', "monospace"],
      },
      fontSize: {
        // Fluid display steps (clamp, >=1.25 ratio). Max caps at ~6rem per the
        // display ceiling; letter-spacing handled per-use, floor -0.04em.
        "display-xl": ["clamp(3rem, 8vw + 1rem, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 5vw + 1rem, 3.75rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 3vw + 0.75rem, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        prose: "68ch", // body line-length cap
      },
      borderRadius: {
        card: "1rem",
      },
      boxShadow: {
        // Blue glow for hover/focus emphasis — the signature as a light source.
        glow: "0 0 0 1px oklch(0.82 0.130 240 / 0.4), 0 4px 24px -4px oklch(0.82 0.130 240 / 0.35)",
        "glow-sm": "0 0 16px -4px oklch(0.82 0.130 240 / 0.45)",
      },
      transitionTimingFunction: {
        // Exponential ease-out — no bounce, no elastic.
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      zIndex: {
        nav: "50",
        overlay: "100",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(1.25rem)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
