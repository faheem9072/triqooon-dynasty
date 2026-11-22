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
        dynasty: {
          950: '#050608',
          900: '#090A0E',
          850: '#0E1016',
          800: '#141720',
          750: '#1B1F2C',
          700: '#252A3C',
          gold: {
            DEFAULT: '#C5A880',
            light: '#E2D1B8',
            dark: '#8C7250',
            champagne: '#D9C7AC',
            muted: '#A38B6B',
            glow: 'rgba(197, 168, 128, 0.15)',
          },
          border: {
            subtle: 'rgba(255, 255, 255, 0.07)',
            gold: 'rgba(197, 168, 128, 0.22)',
            bright: 'rgba(255, 255, 255, 0.14)',
          }
        }
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gold-metallic': 'linear-gradient(135deg, #E2D1B8 0%, #C5A880 50%, #8C7250 100%)',
        'dark-metallic': 'linear-gradient(135deg, #1C1F2B 0%, #12141C 50%, #0A0B10 100%)',
        'radial-glow': 'radial-gradient(circle at 50% 50%, rgba(197, 168, 128, 0.08) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
