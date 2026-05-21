import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        app: {
          bg: '#09090B',
          panel: '#111113',
          elevated: '#17171A',
          line: 'rgba(255,255,255,0.09)',
          muted: '#A1A1AA',
          faint: '#71717A',
          indigo: '#5E6AD2',
          indigoSoft: 'rgba(94,106,210,0.16)',
          success: '#7DD3A8',
          warning: '#EABF6A',
          orange: '#F59E72',
          danger: '#F87171',
        },
      },
      boxShadow: {
        soft: '0 18px 60px rgba(0,0,0,0.35)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 40px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
