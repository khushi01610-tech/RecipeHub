/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        food: {
          orange: {
            light: '#ffedd5', // orange-100
            DEFAULT: '#ea580c', // orange-600
            dark: '#c2410c', // orange-700
            hover: '#f97316' // orange-500
          },
          green: {
            light: '#d1fae5', // green-100
            DEFAULT: '#10b981', // emerald-500
            dark: '#047857' // emerald-700
          },
          brown: {
            light: '#d97706', // amber-600
            DEFAULT: '#78350f', // amber-900
            dark: '#451a03' // amber-950
          },
          cream: {
            light: '#fffefb',
            DEFAULT: '#faf7f2',
            dark: '#f3ede2'
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 25px -5px rgba(120, 53, 15, 0.08), 0 8px 10px -6px rgba(120, 53, 15, 0.08)',
        'glow-orange': '0 0 15px rgba(234, 88, 12, 0.15)',
        'glow-green': '0 0 15px rgba(16, 185, 129, 0.15)',
      }
    },
  },
  plugins: [],
}
