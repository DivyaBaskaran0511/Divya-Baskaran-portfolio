/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF4FF',
          100: '#DBE6FE',
          400: '#5B8DF6',
          500: '#2563EB',
          600: '#1D4FC4',
          700: '#173E9B'
        },
        secondary: {
          DEFAULT: '#7C3AED',
          400: '#9D6BF2',
          500: '#7C3AED',
          600: '#6427C9'
        },
        accent: {
          DEFAULT: '#06B6D4',
          400: '#38D3EC',
          500: '#06B6D4',
          600: '#0592AC'
        },
        ink: {
          DEFAULT: '#0F172A',
          800: '#141E33',
          900: '#0F172A',
          950: '#080D18'
        },
        paper: {
          DEFAULT: '#F8FAFC',
          100: '#F8FAFC',
          200: '#EEF2F8'
        }
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace']
      },
      backgroundImage: {
        'grid-soft': 'linear-gradient(to right, rgba(120,130,160,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,130,160,0.12) 1px, transparent 1px)',
        'aurora': 'radial-gradient(60% 60% at 20% 20%, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0) 70%), radial-gradient(50% 50% at 80% 30%, rgba(124,58,237,0.30) 0%, rgba(124,58,237,0) 70%), radial-gradient(50% 60% at 50% 90%, rgba(6,182,212,0.25) 0%, rgba(6,182,212,0) 70%)'
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.24)',
        'glow-primary': '0 0 40px -8px rgba(37,99,235,0.55)',
        'glow-accent': '0 0 40px -8px rgba(6,182,212,0.5)'
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        blink: 'blink 1s step-end infinite'
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' }
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 }
        }
      }
    }
  },
  plugins: []
}
