import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        vcc: {
          orange: {
            50: '#fff7ed',
            100: '#ffedd5',
            200: '#fed7aa',
            300: '#fdba74',
            400: '#fb923c',
            500: '#f97316',
            600: '#ea580c', // Primary Accent (10%)
            700: '#c2410c', // Primary Hover
            800: '#9a3412',
            900: '#7c2d12',
            950: '#431407',
          },
          slate: {
            50: '#f8fafc',  // Base alt / Cool slate
            100: '#f1f5f9',
            200: '#e2e8f0', // Subtle 1px borders
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569', // Secondary body copy
            700: '#334155',
            800: '#1e293b', // Subheadings & cards
            900: '#0f172a', // Primary Headings & Dark UI
            950: '#020617',
          },
          cream: '#FAF9F6', // Base Warm Cream
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      boxShadow: {
        'card-subtle': '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)',
        'card-hover': '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)',
      },
    },
  },
  plugins: [],
}
export default config
