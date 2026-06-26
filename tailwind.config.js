/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forbidden': {
          'dark': '#0a0e27',
          'darker': '#050810',
          'black': '#0f1419',
          'purple': '#2d1b4e',
          'crimson': '#c41e3a',
          'crimson-glow': '#e63946',
          'glow': '#ff006e',
          'accent': '#8338ec',
        },
        'vault': {
          'gold': '#d4af37',
          'dark-gold': '#a89a38',
        }
      },
      backgroundImage: {
        'forbidden-gradient': 'radial-gradient(circle at 50% 50%, rgba(195, 30, 58, 0.1) 0%, rgba(45, 27, 78, 0.2) 50%, rgba(10, 14, 39, 1) 100%)',
        'forbidden-collage': 'url("/forbidden-collage.png")',
      },
      boxShadow: {
        'crimson-glow': '0 0 20px rgba(196, 30, 58, 0.5)',
        'crimson-glow-lg': '0 0 40px rgba(196, 30, 58, 0.7)',
        'purple-glow': '0 0 20px rgba(131, 56, 236, 0.5)',
        'forbidden-inner': 'inset 0 0 20px rgba(196, 30, 58, 0.2)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slide-in 0.3s ease-out',
        'glitch': 'glitch 0.5s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'glyph-rotate': 'glyph-rotate 8s linear infinite',
        'pulse-slow': 'pulse 6s ease-in-out infinite',
        'drift': 'drift 18s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(196, 30, 58, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(196, 30, 58, 0.7)' },
        },
        'slide-in': {
          'from': { transform: 'translateX(-100%)', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        },
        'glitch': {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glyph-rotate': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        'drift': {
          '0%': { transform: 'translateX(0px) translateY(0px)' },
          '50%': { transform: 'translateX(-20px) translateY(10px)' },
          '100%': { transform: 'translateX(0px) translateY(0px)' },
        },
      },
    },
  },
  plugins: [],
};
