/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1f5ff',
          100: '#e1ecff',
          500: '#1d4ed8',
          600: '#1e40af',
          700: '#1e3a8a'
        },
        accent: {
          500: '#16a34a'
        }
      }
    }
  },
  plugins: []
};

