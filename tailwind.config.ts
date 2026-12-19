import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Indian Landscape Palette
        india: {
          saffron: '#FF9933',
          'saffron-dark': '#E67E22',
          green: '#138808',
          'green-dark': '#0F6B0A',
          navy: '#0B1D3A',
          'navy-light': '#1A3C6E',
          gold: '#FFD700',
          'gold-light': '#FFE55C',
          cream: '#FFF8E7',
          terracotta: '#C65D3A',
          'terracotta-light': '#D97A5A',
          teal: '#009688',
          'teal-light': '#26A69A',
          marble: '#F5F0E8',
          sandstone: '#D4B996',
          forest: '#2E5D3A',
          sunset: '#FF6B35',
          monsoon: '#4A90D9',
        },
        // Semantic colors
        primary: {
          50: '#FFF8E7',
          100: '#FFEDC8',
          500: '#FF9933',
          600: '#E67E22',
          700: '#CC6D1A',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          elevated: '#FAFAFA',
          muted: '#F5F0E8',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
        telugu: ['Noto Sans Telugu', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
} satisfies Config