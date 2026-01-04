/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#E5C558',
          DEFAULT: '#D4AF37',
          dark: '#B08D1A',
        },
        rose: {
          light: '#FCD5DE',
          DEFAULT: '#F8B4C0',
          dark: '#E08A9D',
        },
        sage: {
          light: '#C4DBC0',
          DEFAULT: '#A8C5A0',
          dark: '#86A87D',
        },
        navy: {
          light: '#3E546B',
          DEFAULT: '#2C3E50',
          dark: '#1A2633',
        },
        charcoal: '#1F2937',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lift': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
