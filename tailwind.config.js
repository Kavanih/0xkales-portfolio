/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        black: 'var(--black)', panel: 'var(--panel)', line: 'var(--line)',
        mute: 'var(--mute)', white: 'var(--white)', 'paper-mute': 'var(--paper-mute)',
      },
    },
  },
  plugins: [],
}
