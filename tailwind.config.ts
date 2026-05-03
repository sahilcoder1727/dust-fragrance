import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#c9a050',
        sand: '#e3b15a',
        charcoal: '#0a0908',
        sepia: '#2b2622',
        bone: '#e8e8e0',
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
