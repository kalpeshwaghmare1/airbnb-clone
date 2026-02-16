/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.ejs"],
  theme: {
    extend: {
      colors: {
        rose: {
          500: '#ff385c',
          600: '#d93b58',
        },
        primary: '#ff385c',
        'primary-hover': '#d93b58',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
