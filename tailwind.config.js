/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#0f172a',
          card: '#1e293b',
          neonGreen: '#22c55e',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          text: '#f8fafc',
          muted: '#94a3b8'
        }
      },
      fontFamily: {
        math: ['"Times New Roman"', 'serif']
      }
    },
  },
  plugins: [],
}
