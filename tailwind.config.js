/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          navy: '#0B2545',
          blue: '#134074',
          accent: '#0066CC',
          gold: '#D4AF37',
          saffron: '#FF9933',
          green: '#138808',
          ashoka: '#000080',
          slate: '#F4F7FB',
          border: '#E2E8F0',
          surface: '#FFFFFF',
          text: '#1E293B',
          muted: '#64748B'
        }
      }
    },
  },
  plugins: [],
}
