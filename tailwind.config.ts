import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      borderRadius: {
        lg: '3px',
        xl: '4px',
        '2xl': '5px',
      },
      colors: {
        background: '#0a1114',
        foreground: '#d9edf0',
        surface: {
          50: '#243c42',
          100: '#1a3036',
          200: '#111f24',
          300: '#0e191d',
          400: '#0b1518',
        },
        border: '#30464d',
        line: '#2c444b',
        signal: {
          DEFAULT: 'rgb(var(--signal) / <alpha-value>)',
          hover: 'rgb(var(--signal-hover) / <alpha-value>)',
          light: 'rgb(var(--signal-light) / <alpha-value>)',
        },
        discord: {
          DEFAULT: 'rgb(var(--signal) / <alpha-value>)',
          hover: 'rgb(var(--signal-hover) / <alpha-value>)',
          light: 'rgb(var(--signal-light) / <alpha-value>)',
          green: '#57f287',
          yellow: '#fee75c',
          fuchsia: '#eb459e',
          red: '#ed4245',
        },
        accent: {
          blue: '#5aaab9',
          slate: '#94a3b8',
          soft: '#91d1db',
        },
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['Cascadia Mono', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
