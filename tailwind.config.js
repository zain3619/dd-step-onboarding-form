/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#001A8B',
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"], // Set Poppins as the default sans font
        mono: ["var(--font-geist-mono)", "monospace"], // Keep Geist Mono for mono fonts
      },
    },
  },
  plugins: [],
}