/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { navy: '#0A1128', amber: '#FFB400' }, fontFamily: { heading: ['var(--font-poppins)'], sans: ['var(--font-inter)'] }, boxShadow: { soft: '0 16px 50px rgba(10,17,40,.08)' } } },
  plugins: [],
};
