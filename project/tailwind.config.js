/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        merah: {
          DEFAULT: '#C8102E',
          50: '#FEF2F3',
          100: '#FDE0E4',
          200: '#FAC5CC',
          300: '#F49AA6',
          400: '#EC6376',
          500: '#D63B50',
          600: '#C8102E',
          700: '#A50D26',
          800: '#840F22',
          900: '#6E1120',
        },
        kuning: {
          DEFAULT: '#F5B041',
          50: '#FDF7EC',
          100: '#FAEACB',
          200: '#F5D58E',
          300: '#F0C058',
          400: '#F5B041',
          500: '#E09B2E',
          600: '#B87C24',
          700: '#8E5E1B',
          800: '#654212',
          900: '#3C270A',
        },
        hijau: {
          DEFAULT: '#1B7340',
          50: '#ECF7F1',
          100: '#D0ECD9',
          200: '#A3D9B6',
          300: '#6FC290',
          400: '#3FA56B',
          500: '#1B7340',
          600: '#155E35',
          700: '#114A2A',
          800: '#0D371F',
          900: '#0A2415',
        },
        ink: '#1A2B22',
        canvas: '#F7F4EE',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        lg: '10px',
        xl: '14px',
      },
      boxShadow: {
        card: '0 4px 16px -2px rgba(26, 43, 34, 0.08), 0 2px 6px -2px rgba(26, 43, 34, 0.06)',
        cardHover: '0 12px 28px -6px rgba(26, 43, 34, 0.16), 0 6px 12px -4px rgba(26, 43, 34, 0.10)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'spin-slow': {
          '100%': { transform: 'rotate(360deg)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'wave': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
        'slide-up': 'slide-up 0.5s ease-out both',
        'scale-in': 'scale-in 0.25s ease-out both',
        'slide-in-right': 'slide-in-right 0.35s ease-out both',
        'wave': 'wave 12s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
