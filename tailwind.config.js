/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        haze: '#f8fafc',
        neon: '#22d3ee',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.35), 0 12px 30px rgba(34,211,238,0.2)',
      },
    },
  },
  plugins: [],
}

