/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Our ukay brand palette
        cream:   { DEFAULT: '#FAF7F2', dark: '#F0EBE1' },
        beige:   { DEFAULT: '#E8DDD0', dark: '#D4C5B0' },
        sage:    { DEFAULT: '#8FAF8F', dark: '#6B8F6B', light: '#B8D4B8' },
        earth:   { DEFAULT: '#8B6F5E', dark: '#6B4F3E', light: '#B89080' },
        warm:    { DEFAULT: '#F5E6D3', dark: '#E8D4B8' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl':  '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
    },
  },
  plugins: [],
}