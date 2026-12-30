/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Classic Midnight Navy scale
        forest: {
          950: '#0B1220',
          900: '#101A2E',
          850: '#152238',
          800: '#1B2B45',
          700: '#253A5B',
          600: '#344E75',
        },
        // Warm Ivory Paper scale
        cream: {
          50: '#FDFBF7',
          100: '#F7F3EC',
          200: '#EDE6DA',
          300: '#E0D6C5',
        },
        // Warm Alabaster Stone scale
        beige: {
          200: '#E7DFD2',
          300: '#D6CABA',
          400: '#BEB09B',
        },
        // Champagne Brass scale
        gold: {
          300: '#DFC48D',
          400: '#C7A35D',
          500: '#B08B45',
          600: '#8F6D2E',
        },
        // Classic Slate Blue-Gray scale
        sage: {
          400: '#98A6BD',
          500: '#6E7F99',
          600: '#4F5F76',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(11, 18, 32, 0.42)',
        'editorial-gold': '0 22px 54px -20px rgba(199, 163, 93, 0.25)',
        'editorial-light': '0 20px 50px -24px rgba(16, 26, 46, 0.14)',
      },
      animation: {
        float: 'floatGentle 6.5s ease-in-out infinite',
        'float-slow': 'floatCounter 7.8s ease-in-out infinite',
        'scroll-cue': 'scrollCue 2.2s ease-in-out infinite',
      },
      keyframes: {
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatCounter: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(7px)' },
        },
        scrollCue: {
          '0%': { transform: 'translateY(0)', opacity: '0.9' },
          '70%': { transform: 'translateY(10px)', opacity: '0.15' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
