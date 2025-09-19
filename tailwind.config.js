/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 98%)',
        accent: 'hsl(130, 70%, 50%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 20%, 15%)',
        'text-secondary': 'hsl(210, 20%, 40%)',
        dark: {
          bg: 'hsl(210, 15%, 8%)',
          surface: 'hsl(210, 15%, 12%)',
          'surface-alt': 'hsl(210, 15%, 16%)',
          text: 'hsl(210, 20%, 90%)',
          'text-secondary': 'hsl(210, 20%, 70%)',
          border: 'hsl(210, 15%, 20%)'
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px'
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px'
      },
      fontSize: {
        display: ['3.75rem', { lineHeight: '1', fontWeight: '700' }],
        h1: ['3rem', { lineHeight: '1.2', fontWeight: '600' }],
        h2: ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
        h3: ['1.875rem', { lineHeight: '1.3', fontWeight: '600' }],
        body: ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
        caption: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }]
      },
      boxShadow: {
        card: '0 2px 8px hsla(0, 0%, 0%, 0.1)',
        'card-dark': '0 2px 8px hsla(0, 0%, 0%, 0.3)'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}