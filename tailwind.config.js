/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors for 'Neuro-Kinetic Noir' theme
        'obsidian': '#0A0A0A',
        'charcoal': '#1C1C1C',
        'neon-cyan': '#00F0FF',
        // Original colors (kept for compatibility)
        blue: {
          500: '#007AFF',
          600: '#0051D5',
          700: '#003D99',
        },
      },
      fontFamily: {
        'serif': ['var(--font-playfair)', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'mono': ['monospace'],
      },
      keyframes: {
        // Custom keyframe for a slower, smoother spin
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        // Use the slower spin for the loading animation
        'spin-slow': 'spin-slow 4s linear infinite',
      },
    },
  },
  plugins: [],
}