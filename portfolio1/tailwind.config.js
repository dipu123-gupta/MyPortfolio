/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Design colors
        primary: {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
          light: '#60A5FA',
        },
        secondary: {
          DEFAULT: '#7C3AED',
          dark: '#6D28D9',
          light: '#A78BFA',
        },
        accent: {
          DEFAULT: '#06B6D4',
          dark: '#0891B2',
          light: '#22D3EE',
        },
        neon: {
          cyan: '#06B6D4',
          purple: '#A855F7',
          pink: '#D946EF',
          blue: '#3B82F6',
          green: '#10B981',
        },
        // Luxury dark background layers
        dark: {
          pure: '#000000',
          deep: '#03001C',
          navy: '#0B0F19',
          card: 'rgba(15, 23, 42, 0.45)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        light: {
          bg: '#F8FAFC',
          card: 'rgba(255, 255, 255, 0.75)',
          border: 'rgba(0, 0, 0, 0.06)',
          text: '#0F172A',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-slow-reverse': 'spin-reverse 25s linear infinite',
        'aurora': 'aurora 6s ease infinite',
        'meteor': 'meteor 5s linear infinite',
        'border-pulse': 'borderPulse 4s ease infinite',
        'border-spin': 'borderSpin 4s linear infinite',
        'shimmer': 'shimmerSlide 3.5s ease infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        'caret-blink': 'caretBlink 0.8s ease-in-out infinite',
        'aurora-shift': 'auroraShift 10s ease infinite alternate',
        'particle': 'particleFloat 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        meteor: {
          '0%': { transform: 'rotate(215deg) translateX(0)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'rotate(215deg) translateX(-500px)', opacity: '0' },
        },
        borderPulse: {
          '0%, 100%': { borderColor: 'rgba(37, 99, 235, 0.2)' },
          '50%': { borderColor: 'rgba(6, 182, 212, 0.8)' },
        },
        borderSpin: {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmerSlide: {
          '0%':   { left: '-100%' },
          '60%':  { left: '160%' },
          '100%': { left: '160%' },
        },
        neonPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%':      { transform: 'scale(1.6)', opacity: '0' },
        },
        caretBlink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        auroraShift: {
          '0%':   { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        particleFloat: {
          '0%':   { transform: 'translateY(0px) rotate(0deg)', opacity: '0.6' },
          '50%':  { transform: 'translateY(-20px) rotate(180deg)', opacity: '1' },
          '100%': { transform: 'translateY(0px) rotate(360deg)', opacity: '0.6' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'luxury-dark': 'radial-gradient(circle at top, #0B0F19 0%, #03001C 50%, #000000 100%)',
        'luxury-blue-purple': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #06B6D4 100%)',
        'neon-border': 'linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4, #D946EF, #2563EB)',
        'aurora': 'radial-gradient(ellipse 80% 50% at 20% 40%, rgba(37,99,235,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(124,58,237,0.12) 0%, transparent 60%)',
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(37, 99, 235, 0.5)',
        'glow-secondary': '0 0 15px rgba(124, 58, 237, 0.5)',
        'glow-accent': '0 0 15px rgba(6, 182, 212, 0.5)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-light': '0 8px 32px 0 rgba(31, 38, 135, 0.08)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
