/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'soft-slate': '#F8FAFC',
        'medical-blue': '#2563EB',
        'teal': '#14B8A6',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'geist': ['Geist', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
