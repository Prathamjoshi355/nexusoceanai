/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'nexus-teal': '#00A8A8',
        'nexus-blue': '#1E6FD9',
        'nexus-navy': '#0A192F',
        'nexus-aqua': '#A8DADC',
        'nexus-dark': '#0A1929',
        'nexus-gray': '#6B7280',
      },
      backgroundImage: {
        'nexus-gradient': 'linear-gradient(135deg, #00A8A8 0%, #1E6FD9 100%)',
        'nexus-gradient-dark': 'linear-gradient(135deg, #0A192F 0%, #1E6FD9 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 168, 168, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(30, 111, 217, 0.8)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
