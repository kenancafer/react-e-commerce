// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Vite projenizdeki dosyalar
  ],
  theme: {
    extend: {
      colors: {
        "custom-gray": "#999999",
        "custom-bg": "#222222",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      margin: {
        "100": "100px",
      },
    },
  },
  plugins: [],
};
