/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#22d3ee',
          purple: '#8b5cf6',
          green: '#1db954'
        }
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        ui: ['"Exo 2"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
