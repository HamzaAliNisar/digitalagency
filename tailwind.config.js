/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060B18',
          900: '#0A1224',
          850: '#0D1830',
          800: '#111F3D',
          700: '#1A2C54',
          600: '#25407A',
        },
        accent: {
          300: '#7EB8FF',
          400: '#5AA2FF',
          500: '#2F7FFF',
          600: '#1B66E0',
          700: '#1551B4',
        },
        mist: {
          100: '#F4F7FB',
          200: '#E4EAF3',
          300: '#C3CFE0',
          400: '#8E9CB5',
          500: '#6B7A94',
        },
        success: '#2FBF71',
        warning: '#F5A524',
        error: '#E5484D',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Sora"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.4s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};