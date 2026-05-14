/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sora: ['Sora','sans-serif'], dm: ['DM Sans','sans-serif'] },
      colors: {
        navy: { 950:'#020817', 900:'#0a1628', 800:'#0d1f3c' },
        azure: { 400:'#38bdf8', 500:'#0ea5e9', 600:'#0284c7' },
        gold: { 400:'#fbbf24', 500:'#f59e0b' },
        vip: { red:'#dc2626', dark:'#7f1d1d' }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: { '0%,100%':{transform:'translateY(0)'}, '50%':{transform:'translateY(-18px)'} },
        fadeUp: { '0%':{opacity:'0',transform:'translateY(30px)'}, '100%':{opacity:'1',transform:'translateY(0)'} },
      },
    },
  },
  plugins: [],
}
