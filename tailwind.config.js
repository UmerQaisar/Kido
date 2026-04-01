/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Islamic-themed color palette
        islamic: {
          green: {
            light: '#2D8B4E',
            DEFAULT: '#1B5E32',
            dark: '#144D26',
          },
          gold: {
            light: '#F5D06C',
            DEFAULT: '#D4A843',
            dark: '#B8922E',
          },
          blue: {
            light: '#87CEEB',
            DEFAULT: '#5BA3C6',
            dark: '#3D8AB0',
          },
        },
        // Warm greys for silhouettes
        silhouette: {
          light: '#A0A0A0',
          DEFAULT: '#6B6B6B',
          dark: '#4A4A4A',
        },
      },
      fontFamily: {
        display: ['Fredoka One', 'Bubblegum Sans', 'sans-serif'],
        body: ['Nunito', 'Quicksand', 'sans-serif'],
      },
      animation: {
        'bounce-gentle': 'bounceGentle 0.5s ease-in-out',
        'sparkle': 'sparkle 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%': { opacity: 0, transform: 'scale(0)' },
          '50%': { opacity: 1, transform: 'scale(1.2)' },
          '100%': { opacity: 0, transform: 'scale(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(212, 168, 67, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(212, 168, 67, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
