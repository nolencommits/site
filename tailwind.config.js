/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        'primary-container': '#0ea5e9',
        'primary-fixed': '#e0f2fe',
        'on-background': '#0f172a',
        'on-surface': '#0f172a',
        'on-surface-variant': '#64748b',
        'secondary-container': '#e0f2fe',
        'secondary-fixed': '#f0fdf4',
        'outline-variant': '#94a3b8',
      },
      fontFamily: {
        manrope: ['var(--font-manrope)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
