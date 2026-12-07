import type { Config } from "tailwindcss";

/** Tailwind content paths for the App Router under `src/`. */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        lab: {
          surface: "#111827",
          panel: "#1f2937",
          border: "#374151",
          accent: "#3b82f6",
          success: "#22c55e",
          warning: "#f59e0b",
          muted: "#9ca3af",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;