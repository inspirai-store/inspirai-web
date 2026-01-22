/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'Roboto', 'sans-serif'],
        heading: ['Roboto', 'sans-serif'],
      },
      colors: {
        // Define neutral tones if standard slate/gray isn't enough, 
        // but standard Tailwind colors work well for "neutral".
        // We'll stick to slate/gray in the template.
        primary: {
          light: '#3B82F6', // Blue-500
          DEFAULT: '#2563EB', // Blue-600
          dark: '#1D4ED8', // Blue-700
        }
      },
    },
  },
  plugins: [],
}
