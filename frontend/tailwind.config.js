/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1320px',
      },
    },
    extend: {
      colors: {
        brand: {
          navy: '#14532D',
          blue: '#15803D',
          amber: '#16A34A',
          dark: '#14532D',
          surface: '#F0FDF4',
          ink: '#0F231A',
          muted: '#4A5E53',
          border: '#D1E7DD',
        },
        border: '#D1E7DD',
        input: '#D1E7DD',
        ring: '#15803D',
        background: '#FFFFFF',
        foreground: '#0F231A',
        primary: {
          DEFAULT: '#15803D',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#F0FDF4',
          foreground: '#0F231A',
        },
        accent: {
          DEFAULT: '#16A34A',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F0FDF4',
          foreground: '#4A5E53',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#0F231A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 83, 45, 0.05), 0 8px 24px rgba(21, 128, 61, 0.06)',
        'card-hover': '0 4px 12px rgba(20, 83, 45, 0.08), 0 18px 36px rgba(21, 128, 61, 0.12)',
        nav: '0 2px 16px rgba(20, 83, 45, 0.06)',
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
