/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B1220',
          900: '#0B1220',
          800: '#101a2e',
          700: '#16213c',
          600: '#1c2c4c',
        },
        cloud: {
          DEFAULT: '#F7F9FC',
          100: '#FFFFFF',
          200: '#F7F9FC',
          300: '#EDF1F8',
        },
        brand: {
          DEFAULT: '#1A6FC4',
          50: '#EAF3FC',
          100: '#CFE3F7',
          400: '#3D8AD6',
          500: '#1A6FC4',
          600: '#15579D',
          700: '#114578',
        },
        signal: {
          DEFAULT: '#16A34A',
          light: '#22C55E',
          dim: '#0F7A38',
        },
        slate: {
          DEFAULT: '#64748B',
          50: '#F8FAFC',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(rgba(26,111,196,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(26,111,196,0.06) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '32px 32px',
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
