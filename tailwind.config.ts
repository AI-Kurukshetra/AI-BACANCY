import type { Config } from 'tailwindcss';

const config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1280px'
      }
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#E36C4E',
          foreground: '#FFFFFF'
        },
        secondary: {
          DEFAULT: '#F2B99A',
          foreground: '#3B2518'
        },
        accent: {
          DEFAULT: '#7B6A5E',
          foreground: '#FFFFFF'
        },
        success: {
          DEFAULT: '#2F8D66',
          foreground: '#FFFFFF'
        },
        warning: {
          DEFAULT: '#E2A04A',
          foreground: '#3B2518'
        },
        destructive: {
          DEFAULT: '#C55246',
          foreground: '#FFFFFF'
        },
        muted: {
          DEFAULT: '#EFE7DF',
          foreground: '#6B5F55'
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1E1915'
        }
      },
      borderRadius: {
        xl: '1.25rem',
        lg: '1rem',
        md: '0.75rem'
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.45s ease-out'
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
