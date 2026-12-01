/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        // Project pages use Tailwind's slate and blue throughout. Remapping them
        // to the site's warm graphite neutrals and lime/olive accent keeps those
        // pages on-brand without rewriting every class.
        slate: {
          50: '#f7f6f3',
          100: '#efede8',
          200: '#e2dfd8',
          300: '#c9c5bc',
          400: '#9a968d',
          500: '#75726b',
          600: '#57554f',
          700: '#2a2a2e',
          800: '#141417',
          900: '#0f0f11',
          950: '#09090a',
        },
        blue: {
          50: '#f6ffdc',
          100: '#ecffb8',
          200: '#dcff80',
          300: '#d4ff3a',
          400: '#c8f230',
          500: '#a3cc12',
          600: '#536c00',
          700: '#435800',
          800: '#334300',
          900: '#222d00',
          950: '#141b00',
        },
      },
      fontFamily: {
        sans: ['var(--sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--serif)', 'Georgia', 'serif'],
        mono: ['var(--mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
