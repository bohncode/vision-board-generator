/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors for 'Neuro-Kinetic Noir' theme
        'obsidian': '#0A0A0A',
        'charcoal': '#1C1C1C',
        'neon-cyan': '#00F0FF',
        'neon-purple': '#A200FF', // ⬅️ ADDED THIS COLOR (Fixes consistency issue)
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
        // NEW: Keyframe for success state animation
        'pulse-cyan': {
          '0%, 100%': { boxShadow: '0 0 0px rgba(0, 240, 255, 0)' },
          '50%': { boxShadow: '0 0 15px rgba(0, 240, 255, 0.7)' },
        }
      },
      animation: {
        // Use the slower spin for the loading animation
        'spin-slow': 'spin-slow 4s linear infinite',
        // NEW: Animation for the successful synthesis flash
        'pulse-cyan': 'pulse-cyan 1s ease-in-out', 
      },
    },
  },
  plugins: [],
}