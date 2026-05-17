
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        lunar: {
          50: '#F5F6FF',
          100: '#EFF1FF',
          500: '#7C8CFF',
          600: '#5E6EEC'
        },
        silver: '#D9D9D9',
        surface: '#F7F7F8',
        text: '#111111',
        muted: '#6B7280'
      },
      boxShadow: {
        card: '0 24px 80px rgba(17, 17, 17, 0.06)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')]
}

export default config
