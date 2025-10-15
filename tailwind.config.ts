import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/styles/**/*.{css}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--sk-bg) / <alpha-value>)',
        ink: 'rgb(var(--sk-ink) / <alpha-value>)',
        muted: 'rgb(var(--sk-muted) / <alpha-value>)',
        border: 'rgb(var(--sk-border) / <alpha-value>)',
        primary: 'rgb(var(--sk-teal-600) / <alpha-value>)',
        'primary-50': 'rgb(var(--sk-teal-50) / <alpha-value>)',
        'primary-100': 'rgb(var(--sk-teal-100) / <alpha-value>)',
        'primary-200': 'rgb(var(--sk-teal-200) / <alpha-value>)',
        'primary-300': 'rgb(var(--sk-teal-300) / <alpha-value>)',
        'primary-400': 'rgb(var(--sk-teal-400) / <alpha-value>)',
        'primary-500': 'rgb(var(--sk-teal-500) / <alpha-value>)',
        'primary-600': 'rgb(var(--sk-teal-600) / <alpha-value>)',
        'primary-700': 'rgb(var(--sk-teal-700) / <alpha-value>)',
        'primary-800': 'rgb(var(--sk-teal-800) / <alpha-value>)',
        'primary-900': 'rgb(var(--sk-teal-900) / <alpha-value>)',
        coral: 'rgb(var(--sk-coral-500) / <alpha-value>)',
        violet: 'rgb(var(--sk-violet-500) / <alpha-value>)',
        success: 'rgb(var(--sk-success-600) / <alpha-value>)',
        warning: 'rgb(var(--sk-warning-600) / <alpha-value>)',
        error: 'rgb(var(--sk-error-600) / <alpha-value>)',
      },
      borderRadius: { sm: '8px', DEFAULT: '12px', lg: '16px', xl: '20px' },
      boxShadow: {
        'sm': '0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 1px rgba(15, 23, 42, 0.04)',
        'md': '0 8px 24px rgba(15, 23, 42, 0.10)',
      },
      spacing: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px', 8: '32px' },
    },
  },
  plugins: [],
}

export default config
