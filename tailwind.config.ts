import type { Config } from 'tailwindcss'

export default <Config>{
  darkMode: 'class',
  content: [],
  theme: {
    extend: {
      colors: {
        primary: '#1e3a8a',
        secondary: '#3b82f6',

        background: {
          light: '#F3F4F6',
          dark: '#0f172a',
        },
        surface: {
          light: '#ffffff',
          dark: '#1e293b',
        },
        border: {
          light: '#e2e8f0',
          dark: '#334155',
        },

        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#64748b',

        kpi: {
          'orange-bg': '#FFF8E7',
          'red-bg': '#FFF1F2',
          'blue-bg': '#F1F5F9',
        },
      },

      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },

      borderRadius: {
        DEFAULT: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
      },

      boxShadow: {
        soft: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      },
    },
  },
}
