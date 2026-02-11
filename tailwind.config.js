/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#9E7FFF',
        secondary: '#38bdf8',
        accent: '#f472b6',
        background: '#0F172A',
        surface: '#1E293B',
        'surface-light': '#334155',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        // Cores da Neura
        neura: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // Cores dos tokens Neura
        solana: '#00ffa3',
        polygon: '#8247e5',
        sui: '#6fbcf0',
        ztusd: '#4caf50',
        wankr: '#2a5ada',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient': 'gradient 8s ease infinite',
        'neural-pulse': 'neural-pulse 3s ease-in-out infinite',
        'network-pulse': 'network-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(158, 127, 255, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(158, 127, 255, 0.8)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'neural-pulse': {
          '0%, 100%': { 
            opacity: '0.3',
            transform: 'scale(1)',
          },
          '50%': { 
            opacity: '0.7',
            transform: 'scale(1.1)',
          },
        },
        'network-pulse': {
          '0%, 100%': { 
            boxShadow: '0 0 0 0 rgba(16, 185, 129, 0.7)',
          },
          '50%': { 
            boxShadow: '0 0 0 10px rgba(16, 185, 129, 0)',
          },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}