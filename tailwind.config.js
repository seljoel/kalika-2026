/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kalika: {
          maroon: '#3A0808',
          crimson: '#651414',
          gold: '#D5A447',
          warmgold: '#B88932',
          cream: '#F4E5C4',
          bg: '#160606',
          surface: '#220A0A'
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
        malayalam: ['Noto Serif Malayalam', 'sans-serif']
      }
    }
  },
  plugins: []
}