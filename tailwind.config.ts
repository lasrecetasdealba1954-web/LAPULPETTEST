import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core Space Colors
        space: {
          navy: "#0a0a1a",
          "navy-light": "#0f0f24",
          "navy-dark": "#050510",
        },
        cosmic: {
          purple: "#1a1a3a",
          "purple-light": "#252550",
          "purple-dark": "#12122a",
          violet: "#3d3d7a",
          indigo: "#2a2a5a",
        },
        // Star Colors
        star: {
          white: "#ffffff",
          cream: "#f8f6f0",
          silver: "#c0c0d0",
          pale: "#e8e8f0",
        },
        // Nebula Accents
        nebula: {
          pink: "#ff6b9d",
          "pink-light": "#ff8fb3",
          "pink-dark": "#e54d7f",
          cyan: "#4ecdc4",
          "cyan-light": "#7eded8",
          "cyan-dark": "#2eb8af",
          blue: "#6b7fff",
          "blue-light": "#8c9aff",
          "blue-dark": "#4a5fe0",
          magenta: "#c471ed",
          "magenta-light": "#d494f2",
          "magenta-dark": "#a54cd9",
        },
        // Warm Accents
        warm: {
          gold: "#ffd700",
          "gold-light": "#ffe44d",
          "gold-dark": "#ccac00",
          amber: "#ffb347",
          "amber-light": "#ffc570",
          "amber-dark": "#e69520",
          coral: "#ff6f61",
          sunset: "#ff7e5f",
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', "Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
        display: ["Orbitron", '"Space Grotesk"', "sans-serif"],
      },
      backgroundImage: {
        "space-radial": "radial-gradient(ellipse at center, #1a1a3a 0%, #0a0a1a 70%, #050510 100%)",
        "cosmic-vertical": "linear-gradient(180deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a1a 100%)",
        "nebula-pink": "linear-gradient(135deg, #ff6b9d 0%, #c471ed 100%)",
        "nebula-cyan": "linear-gradient(135deg, #4ecdc4 0%, #6b7fff 100%)",
        "nebula-gold": "linear-gradient(135deg, #ffd700 0%, #ff7e5f 100%)",
        aurora: "linear-gradient(135deg, #4ecdc4 0%, #c471ed 50%, #ff6b9d 100%)",
        "btn-primary": "linear-gradient(135deg, #4ecdc4 0%, #2eb8af 100%)",
        "btn-secondary": "linear-gradient(135deg, #6b7fff 0%, #4a5fe0 100%)",
        "btn-accent": "linear-gradient(135deg, #ff6b9d 0%, #c471ed 100%)",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(78, 205, 196, 0.3)",
        "glow-md": "0 0 20px rgba(78, 205, 196, 0.4)",
        "glow-lg": "0 0 30px rgba(78, 205, 196, 0.5)",
        "glow-pink": "0 0 20px rgba(255, 107, 157, 0.4)",
        "glow-purple": "0 0 20px rgba(196, 113, 237, 0.4)",
        "glow-blue": "0 0 20px rgba(107, 127, 255, 0.4)",
        "glow-gold": "0 0 20px rgba(255, 215, 0, 0.4)",
        "card-sm": "0 2px 8px rgba(0, 0, 0, 0.4), 0 0 1px rgba(255, 255, 255, 0.1)",
        "card-md": "0 4px 16px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255, 255, 255, 0.1)",
        "card-lg": "0 8px 32px rgba(0, 0, 0, 0.6), 0 0 1px rgba(255, 255, 255, 0.1)",
        "card-hover": "0 12px 40px rgba(0, 0, 0, 0.7), 0 0 1px rgba(255, 255, 255, 0.15)",
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        "twinkle-slow": "twinkle 6s ease-in-out infinite",
        "twinkle-fast": "twinkle 2.5s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
        "scale-in": "scaleIn 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(78, 205, 196, 0.5)" },
          "50%": { boxShadow: "0 0 20px rgba(78, 205, 196, 0.8)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          from: { transform: "scale(0.95)", opacity: "0" },
          to: { transform: "scale(1)", opacity: "1" },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
