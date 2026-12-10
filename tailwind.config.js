/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0C0C0C',
          graphite: '#202020',
          silver: '#C0C0C0',
          white: '#FAFAFA',
          green: '#34563C',
          greenLight: '#4A7A56',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wideplus: '0.18em',
      },
    },
  },
  plugins: [],
}
