/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink, #111111)',
        cream: 'var(--cream, #FFF8ED)',
        sun: '#FFD93D',
        coral: '#FF6B6B',
        mint: '#4ECDC4',
        lavender: '#B4A7F5',
      },
      boxShadow: {
        'brutal-sm': '3px 3px 0px #111111',
        brutal: '6px 6px 0px #111111',
        'brutal-lg': '10px 10px 0px #111111',
      },
      borderRadius: { card: '18px', pill: '999px' },
      borderWidth: { 3: '3px' },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
      },
      transitionTimingFunction: {
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
