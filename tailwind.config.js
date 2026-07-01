/** @type {import('tailwindcss').Config} */
// Apothecary design system — Tailwind theme wired to tokens.json.
// Principles enforced here: no shadow scale, no radius > 4px, no gradients.
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    // Replace defaults so nothing off-system leaks in.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ink: {
        900: "#0E0E0E",
        700: "#2A2A2A",
        500: "#6B6B6B",
      },
      paper: {
        50: "#FAFAF7",
        100: "#F2F0EA",
      },
      rule: "#E5E2DA",
      accent: "#7A5C3F",
      signal: {
        good: "#3E5A3E",
        warn: "#7A3E3E",
      },
    },
    fontFamily: {
      display: ['"Cormorant Garamond"', '"Fraunces"', "Georgia", "serif"],
      body: ['"Inter"', '"Söhne"', "system-ui", "-apple-system", "sans-serif"],
    },
    // 1.25 modular scale, base 16px, line-height 1.55
    fontSize: {
      xs: ["0.8rem", { lineHeight: "1.55" }],
      sm: ["0.889rem", { lineHeight: "1.55" }],
      base: ["1rem", { lineHeight: "1.55" }],
      lg: ["1.25rem", { lineHeight: "1.5" }],
      xl: ["1.5625rem", { lineHeight: "1.4" }],
      "2xl": ["1.953rem", { lineHeight: "1.3" }],
      "3xl": ["2.441rem", { lineHeight: "1.2" }],
      "4xl": ["3.052rem", { lineHeight: "1.1" }],
      "5xl": ["3.815rem", { lineHeight: "1.05" }],
    },
    letterSpacing: {
      tight: "-0.01em",
      normal: "0em",
      wide: "0.08em",
      wider: "0.18em",
    },
    lineHeight: {
      none: "1",
      tight: "1.2",
      snug: "1.4",
      normal: "1.55",
    },
    // 8pt grid — override spacing entirely
    spacing: {
      0: "0px",
      1: "8px",
      2: "16px",
      3: "24px",
      4: "32px",
      5: "40px",
      6: "48px",
      8: "64px",
      10: "80px",
      12: "96px",
      16: "128px",
      20: "160px",
      px: "1px",
    },
    // Nothing larger than 4px
    borderRadius: {
      none: "0px",
      xs: "2px",
      sm: "4px",
    },
    borderWidth: {
      0: "0px",
      DEFAULT: "1px", // hairline
    },
    // Shadows are prohibited — only "none" exists.
    boxShadow: {
      none: "none",
    },
    // Gradients are prohibited — no backgroundImage theme.
    backgroundImage: {},
    extend: {
      maxWidth: {
        container: "1200px",
      },
    },
  },
  corePlugins: {
    // Belt-and-suspenders: keep gradient utilities off the system.
    gradientColorStops: false,
  },
  plugins: [],
};
