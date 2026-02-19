/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0D0D0D',
          soft: '#1A1A1A',
          muted: '#2D2D2D',
        },
        paper: {
          DEFAULT: '#F5F0E8',
          warm: '#EDE8DE',
          cool: '#F8F6F2',
        },
        accent: {
          amber: '#F59E0B',
          coral: '#F97316',
          jade: '#10B981',
          violet: '#8B5CF6',
          sky: '#0EA5E9',
        },
      },
      boxShadow: {
        'card': '4px 4px 0px #0D0D0D',
        'card-lg': '6px 6px 0px #0D0D0D',
        'card-hover': '2px 2px 0px #0D0D0D',
        'inset': 'inset 2px 2px 0px rgba(0,0,0,0.15)',
      },
      animation: {
        'slide-in': 'slideIn 0.2s ease-out',
        'fade-in': 'fadeIn 0.15s ease-out',
        'wiggle': 'wiggle 0.3s ease-in-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
      },
    },
  },
  plugins: [],
}
