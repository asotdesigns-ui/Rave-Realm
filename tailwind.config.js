/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "lime" is the brand yellow. The name is kept so existing classes still work.
        lime: {
          DEFAULT: "#FAD701",
          soft: "#FCE87A",
          deep: "#8A6D00",
          hover: "#E8C700",
        },
        ink: {
          DEFAULT: "#08080A",
          soft: "#141418",
          muted: "#6B6B73",
        },
        haze: {
          violet: "#6D3BFF",
          magenta: "#FF4D9D",
          cyan: "#00D1FF",
          deep: "#120A2E",
        },
        cloud: "#F2F2F2",
      },
      fontFamily: {
        display: ['"Inter Tight"', "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        shell: "28px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        rise: "rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
