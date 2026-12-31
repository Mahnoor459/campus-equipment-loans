import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {extend: {colors: {ink: '#142d34', teal: {50:'#eefaf7',100:'#d5f0e9',600:'#087969',700:'#086458',800:'#064d45'}}}},
  plugins: []
} satisfies Config;
