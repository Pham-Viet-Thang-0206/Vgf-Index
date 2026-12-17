/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT:'#0A122A',
          secondary: "#050D25"
        }
        ,

        surface: {
          DEFAULT: '#131A33',
          secondary: '#171E37',
          tertiary: '#212942',
        },

        border: '#2C344D',

        text: {
          primary: '#DBE1FF',
          secondary: '#D0C5AF',
          muted: '#99907C',
        },

        gold: {
          DEFAULT: '#F2CA50',
          dark: '#D0C5AF',
        },

        success: '#58E7AA',
        info: '#94CCFF',
        danger: '#FFB4AB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {nav: '12px'},
      fontWeight: {nav: '400'},
    },
  },
  plugins: [],
}
