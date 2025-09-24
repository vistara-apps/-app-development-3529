/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230 10% 5%)',
        surface: 'hsl(230 10% 10%)',
        primary: 'hsl(240 80% 50%)',
        accent: 'hsl(150 70% 45%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 75%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.2)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.4)',
      },
      backgroundImage: {
        'gradient-fitness': 'linear-gradient(135deg, hsl(240 80% 50%), hsl(150 70% 45%))',
        'gradient-dark': 'linear-gradient(135deg, hsl(230 10% 5%), hsl(230 10% 10%))',
      }
    },
  },
  plugins: [],
}