/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAF7',
        ink: '#0F0F1A',
        'ink-soft': '#6B6B6B',
        midnight: '#1C1C2E',
        'midnight-glow': '#6B5B95',
        botanical: '#4A7C59',
        earth: '#C4A882',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
