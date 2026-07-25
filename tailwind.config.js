/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Castle Lawns brand palette
        cream: {
          DEFAULT: '#FBF8F1',
          50: '#FDFBF6',
          100: '#FBF8F1',
          200: '#F5EEDD',
          300: '#EDE2C8',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#DcC079',
          dark: '#A6862F',
        },
        forest: {
          DEFAULT: '#1F3D2B',
          light: '#2F5C40',
          dark: '#152A1D',
        },
        // Semantic aliases used by the cinematic hero
        background: '#FBF8F1',
        ink: '#152A1D',
        muted: '#6F6F6F',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-2.46px',
      },
      animation: {
        'fade-rise': 'fade-rise 0.8s ease-out both',
        'fade-rise-delay': 'fade-rise 0.8s ease-out 0.2s both',
        'fade-rise-delay-2': 'fade-rise 0.8s ease-out 0.4s both',
      },
      keyframes: {
        'fade-rise': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
