import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        background: "#FAFAF9",
        "background-dark": "#0F0F0E",
        accent: "#1A7F5A",
        "accent-amber": "#C17D3C",
        "text-primary": "#1C1C1A",
        "text-secondary": "#6B7280",
        "text-muted": "#9CA3AF",
        border: "rgba(0,0,0,0.08)",
        "border-dark": "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        geist: ["var(--font-geist-sans)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        "hero-lg": ["72px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "hero-sm": ["44px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "section-lg": ["48px", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        "section-sm": ["32px", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        "stat-lg": ["64px", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "stat-sm": ["40px", { lineHeight: "1", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        content: "1200px",
      },
      spacing: {
        section: "120px",
        "section-mobile": "72px",
      },
      borderRadius: {
        card: "12px",
        "card-lg": "16px",
      },
      transitionTimingFunction: {
        layar: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "grain": "grain 8s steps(10) infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "count-up": "countUp 1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "20%": { transform: "translate(3%, 1%)" },
          "30%": { transform: "translate(-1%, 4%)" },
          "40%": { transform: "translate(4%, -2%)" },
          "50%": { transform: "translate(-3%, 3%)" },
          "60%": { transform: "translate(1%, -4%)" },
          "70%": { transform: "translate(-4%, 1%)" },
          "80%": { transform: "translate(2%, -1%)" },
          "90%": { transform: "translate(-1%, 3%)" },
        },
        countUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
        "float": "0 8px 32px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
