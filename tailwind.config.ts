import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6fc',
          100: '#dbeaf7',
          200: '#b9d6ef',
          300: '#8bbce4',
          400: '#5a9dd4',
          500: '#3280c2', // RECS logo blue
          600: '#2a6ba3',
          700: '#245a88',
          800: '#1f4b70',
          900: '#333d60', // RECS logo navy
        },
        secondary: {
          400: '#bfdc6d',
          500: '#a9cf46', // RECS logo green
          600: '#8db32f',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;