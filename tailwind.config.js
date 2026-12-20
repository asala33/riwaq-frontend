/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: '#F4EFEA',
        olive: {
          DEFAULT: '#4A5D4E',
          dark: '#3A4A3E',
          light: '#647A69',
        },
        terracotta: {
          DEFAULT: '#8C4A32',
          dark: '#6F3926',
          light: '#A85D42',
        },
        ink: '#2C2C2C',
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      borderRadius: {
        heritage: '1rem',
      },
    },
  },
  plugins: [],
}
