/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0f7f2',
          100: '#d9ede0',
          200: '#b3dbc2',
          300: '#7ec09a',
          400: '#4ea172',
          500: '#2d7a52',
          600: '#1F3D2B',
          700: '#1a3325',
          800: '#152a1e',
          900: '#0f1f16',
        },
        cream: {
          50:  '#FDFCFA',
          100: '#FAF7F2',
          200: '#F5EFE4',
          300: '#EDE3D1',
        },
        terra: {
          400: '#f09a5e',
          500: '#E8823A',
          600: '#d06a24',
          700: '#b55a1a',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
};
