import type { Config } from "tailwindcss";

/**
 * Design tokens live here so the whole site shares one source of truth.
 * The palette is intentionally monochrome with a single warm accent.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          // Near-black background scale.
          DEFAULT: "#090909",
          900: "#0e0e0e",
          800: "#141414",
          700: "#1c1c1c",
          600: "#262626",
        },
        chalk: "#f5f5f3", // Primary text (soft white — never pure #fff).
        ash: "#8a8a86", // Secondary text.
        smoke: "#5c5c58", // Tertiary / muted text.
        accent: {
          DEFAULT: "#ff5a36", // The single bright accent. Use sparingly.
          soft: "#ff7a5c",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Fluid display sizes using clamp for graceful scaling 320 → 1920.
        "display-sm": ["clamp(2.5rem, 8vw, 4.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        display: ["clamp(3rem, 12vw, 9rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(3.5rem, 15vw, 12rem)", { lineHeight: "0.9", letterSpacing: "-0.045em" }],
      },
      letterSpacing: {
        tightest: "-0.045em",
        eyebrow: "0.24em",
      },
      maxWidth: {
        reading: "38rem", // Comfortable measure for body copy.
        page: "84rem",
      },
      spacing: {
        section: "clamp(6rem, 14vw, 12rem)",
      },
      transitionTimingFunction: {
        // Apple-esque easing curves.
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
