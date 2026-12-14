/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3ED',
        ivory: '#FDFCF8',
        terracotta: '#96351F',
        'terracotta-deep': '#702817',
        forest: '#344D3F',
        sage: '#788B70',
        charcoal: '#171614',
        warm: '#A49C8D',
        gold: '#C6A66A',
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['"Mulish"', 'system-ui', 'sans-serif'],
        script: ['"Bodoni Moda"', 'Georgia', 'serif'],
        mono: ['"Mulish"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.3em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
        arch: '14rem 14rem 2.5rem 2.5rem',
      },
      boxShadow: {
        warm: '0 24px 70px -32px rgba(23, 22, 20, 0.35)',
        card: '0 18px 50px -30px rgba(112, 40, 23, 0.28)',
        float: '0 30px 90px -35px rgba(23, 22, 20, 0.45)',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'spin-slow': 'spin 26s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
}
