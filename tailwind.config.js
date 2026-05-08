/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Orbitron'", "monospace"],
        body: ["'Exo 2'", "sans-serif"],
      },
      colors: {
        bg: {
          900: "#080b14",
          800: "#0d1120",
          700: "#121828",
          600: "#1a2235",
        },
        red: {
          500: "#ef4444",
          600: "#dc2626",
          glow: "#ff2222",
        },
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
          glow: "#00e5ff",
        },
      },
      animation: {
        pulse_slow: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        ping_slow: "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
      },
      boxShadow: {
        red_glow: "0 0 20px rgba(239,68,68,0.5), 0 0 60px rgba(239,68,68,0.2)",
        cyan_glow: "0 0 20px rgba(34,211,238,0.4), 0 0 60px rgba(34,211,238,0.15)",
        card: "0 8px 32px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
}
