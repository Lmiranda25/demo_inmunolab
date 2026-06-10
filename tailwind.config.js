/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        // Paleta de marca Dr. InmunoLab
        brand: {
          green: '#1FA64A',
          'green-dark': '#16833A',
          'green-light': '#3FC96A',
          blue: '#0098DA',
          'blue-dark': '#0077AE',
          'blue-light': '#33B2E8',
        },
        ink: '#0F2233',
        mist: '#F4FAFB',
      },
      height: {
        18: '4.5rem',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(15, 34, 51, 0.18)',
        glow: '0 0 0 1px rgba(31,166,74,0.1), 0 18px 50px -15px rgba(0,152,218,0.35)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #1FA64A 0%, #0098DA 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(31,166,74,0.08) 0%, rgba(0,152,218,0.10) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'bubble-up': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.7' },
          '100%': { transform: 'translateY(-120px) scale(0.3)', opacity: '0' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
