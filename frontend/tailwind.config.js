/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Racing Mail Brand Colors
        background: '#020202',
        surface: '#09090B',
        'surface-highlight': '#18181B',
        primary: '#00FF00',
        'primary-dim': '#15803d',
        secondary: '#27272A',
        'text-primary': '#FFFFFF',
        'text-secondary': '#A1A1AA',
        'text-muted': '#52525B',
        border: '#27272A',
        'border-highlight': '#3F3F46',
      },
      fontFamily: {
        chivo: ['Chivo', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 255, 0, 0.3)',
        'neon-lg': '0 0 30px rgba(0, 255, 0, 0.4)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
