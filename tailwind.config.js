/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F5F4F0',
        surface: '#FFFFFF',
        surfaceMuted: '#ECEAE3',
        ink: '#111113',
        inkMuted: '#636369',
        charcoal: '#141416',
        doorNavy: '#182B49',
        doorPlum: '#45243A',
        doorSage: '#70826C',
        doorTerra: '#B55427',
        brass: '#D4B475',
      },
    },
  },
  plugins: [],
}
