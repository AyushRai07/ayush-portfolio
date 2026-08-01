/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0C14",
        bgRaised: "#11121C",
        bgEditor: "#0E0F18",
        line: "#2A2C3B",
        text: "#EDEDF2",
        textDim: "#8A8C9E",
        textFaint: "#55576B",
        amber: "#F2A93B",
        violet: "#9C8CFF",
        green: "#6BCB8D",
        red: "#E97A7A",
        blue: "#7AAEE9",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "50%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
