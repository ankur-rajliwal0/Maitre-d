/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    container:{
    center:true,
    padding:"12px",
    screens :{
      sm:"640px",
      md:"768px",
      lg:"1024px",
      xl:"1280px",
      '2XL':"1451px"
    }
    },
    extend: {
      fontFamily: {
        Work_sans:["Work Sans", "sans-serif"],
    }
    },
  },
  plugins: [],
}

