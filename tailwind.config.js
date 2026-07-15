/** @type {import('tailwindcss').Config} */

// Colors are driven by semantic CSS variables defined in src/index.css so the
// light/dark toggle swaps the whole UI at once. Each token is an OKLCH triad;
// the `/ <alpha-value>` shim keeps Tailwind opacity utilities working.
const withAlpha = (v) => `oklch(var(${v}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: withAlpha("--bg"),
        "bg-elevated": withAlpha("--bg-elevated"),
        surface: withAlpha("--surface"),
        line: withAlpha("--line"),
        ink: withAlpha("--ink"),
        "ink-strong": withAlpha("--ink-strong"),
        muted: withAlpha("--muted"),
        blue: {
          DEFAULT: withAlpha("--blue"),
          ink: withAlpha("--blue-ink"),
          btn: withAlpha("--blue-btn"),
          contrast: withAlpha("--blue-contrast"),
          powder: withAlpha("--powder"),
        },
      },
      fontFamily: {
        // Poppins for display (rounded, friendly), Nunito Sans for body,
        // Silkscreen for the pixel UI layer.
        display: ['"Poppins"', "system-ui", "sans-serif"],
        sans: ['"Nunito Sans"', "system-ui", "sans-serif"],
        pixel: ['"Silkscreen"', "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 7vw + 1rem, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw + 1rem, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.6rem, 2.5vw + 0.75rem, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        prose: "66ch",
      },
      borderRadius: {
        card: "1.25rem",
      },
      boxShadow: {
        glow: "0 0 0 1px oklch(var(--glow) / 0.35), 0 6px 28px -6px oklch(var(--glow) / 0.4)",
        "glow-sm": "0 2px 18px -4px oklch(var(--glow) / 0.4)",
        soft: "0 4px 24px -8px oklch(0.2 0.02 250 / 0.12)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      zIndex: {
        nav: "50",
        overlay: "100",
      },
    },
  },
  plugins: [],
};
