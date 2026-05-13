/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        navy: {
          900: '#0a0f1e',
          800: '#0d1426',
          700: '#101930',
          600: '#161f3d',
          500: '#1e2a4a',
          400: '#2a3a5e',
          300: '#3a4f7a',
        },
        purple: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
        warning: {
          100: '#fef3c7',
          200: '#fde68a',
          500: '#f59e0b',
          800: '#92400e',
        },
        attention: {
          100: '#ffedd5',
          200: '#fed7aa',
          500: '#f97316',
          800: '#9a3412',
        },
        glass: {
          light: 'rgba(255,255,255,0.06)',
          medium: 'rgba(255,255,255,0.10)',
          border: 'rgba(255,255,255,0.12)',
          highlight: 'rgba(255,255,255,0.18)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'slide-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%':   { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-out-left': {
          '0%':   { opacity: '1', transform: 'translateX(0)' },
          '100%': { opacity: '0', transform: 'translateX(-32px)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'zoom-in': {
          '0%':   { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'emoji-bounce': {
          '0%, 100%': { transform: 'scale(1)' },
          '40%':      { transform: 'scale(1.35) rotate(-6deg)' },
          '70%':      { transform: 'scale(1.15) rotate(3deg)' },
        },
        'heartbeat': {
          '0%, 100%': { transform: 'scale(1)' },
          '14%':      { transform: 'scale(1.12)' },
          '28%':      { transform: 'scale(1)' },
          '42%':      { transform: 'scale(1.08)' },
          '70%':      { transform: 'scale(1)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.4)' },
          '50%':      { boxShadow: '0 0 0 14px rgba(34,197,94,0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'ripple': {
          '0%':   { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(2.8)', opacity: '0' },
        },
        'confetti-fall': {
          '0%':   { transform: 'translateY(-20px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(120vh) rotate(720deg)', opacity: '0' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'stagger-1': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-up':       'slide-up 0.45s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':        'fade-in 0.35s ease both',
        'zoom-in':        'zoom-in 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'emoji-bounce':   'emoji-bounce 0.5s cubic-bezier(0.36,0.07,0.19,0.97)',
        'heartbeat':      'heartbeat 1.6s ease-in-out infinite',
        'pulse-glow':     'pulse-glow 2s ease-in-out infinite',
        'float':          'float 3.5s ease-in-out infinite',
        'shimmer':        'shimmer 2.5s linear infinite',
        'ripple':         'ripple 1.4s ease-out infinite',
        'spin-slow':      'spin-slow 8s linear infinite',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
}
