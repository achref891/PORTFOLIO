/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050713',
          card: '#0b1026',
          cardHover: '#101738',
          border: 'rgba(0, 243, 255, 0.15)',
          borderGlow: 'rgba(0, 243, 255, 0.4)',
          cyan: '#00f3ff',
          blue: '#0066ff',
          purple: '#9d4edd',
          magenta: '#ff007f',
          green: '#00ff66',
          yellow: '#ffcc00',
          dark: '#02040a'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(0, 243, 255, 0.35)',
        'neon-magenta': '0 0 15px rgba(255, 0, 127, 0.35)',
        'neon-purple': '0 0 15px rgba(157, 78, 221, 0.35)',
        'cyber-card': '0 8px 32px 0 rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(0, 243, 255, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 5px rgba(0, 243, 255, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 15px rgba(0, 243, 255, 0.8))' }
        }
      }
    },
  },
  plugins: [],
}
