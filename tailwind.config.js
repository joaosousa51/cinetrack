/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f5f5f6',
          100: '#e5e6e8',
          200: '#cfd0d4',
          300: '#adafb5',
          400: '#84868f',
          500: '#696b74',
          600: '#5a5b63',
          700: '#4c4d54',
          800: '#434349',
          900: '#1a1a22',
          950: '#0d0d12',
        },
        accent: {
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
