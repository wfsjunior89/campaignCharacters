import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F0D060',
          dark: '#A88B20',
        },
        parchment: '#F5E6C8',
        darkbg: '#1a1614',
        cardbg: '#252220',
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"Crimson Text"', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
