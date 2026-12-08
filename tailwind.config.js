/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: '#F6F4EF',
        linen: '#EAE6DD',
        charcoal: '#16181D',
        emerald: '#0F766E',
        copper: '#C26D3D',
        graphite: '#4B5563',
        hairline: '#D8D3C8',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        stage: '6px',
        plate: '6px',
        badge: '4px',
      },
    },
  },
  plugins: [],
}
