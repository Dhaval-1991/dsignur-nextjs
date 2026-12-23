import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--color-bg)',
        foreground: 'var(--color-fg)',
        primary: {
          DEFAULT: 'var(--color-accent)',
          foreground: 'var(--color-accent-contrast)',
        },
        ink: '#0A0A0A',
        bone: '#F4F4F0',
        muted: {
          DEFAULT: '#A7A7A2',
          foreground: '#0A0A0A',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          foreground: 'var(--color-accent-contrast)',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#0A0A0A',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#0A0A0A',
        },
        secondary: {
          DEFAULT: '#EAEAE4',
          foreground: '#0A0A0A',
        },
        destructive: {
          DEFAULT: '#C8553D',
          foreground: '#F4F4F0',
        },
        border: 'var(--color-border)',
        input: '#0A0A0A',
        ring: 'var(--color-accent)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex-mono)', 'ui-monospace', 'monospace'],
        hand: ['var(--font-caveat)', 'cursive'],
      },
      fontSize: {
        'display-xl': ['var(--display-xl)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        'display-lg': ['var(--display-lg)', { lineHeight: '0.95', letterSpacing: '-0.035em' }],
        'display-md': ['var(--display-md)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        'display-sm': ['var(--display-sm)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
        'heading-lg': ['var(--heading-lg)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'heading-md': ['var(--heading-md)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'heading-sm': ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'body-lg': ['1.25rem', { lineHeight: '1.6', letterSpacing: '-0.005em' }],
        'body': ['1.0625rem', { lineHeight: '1.6' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.55' }],
        'label': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.14em' }],
        'label-sm': ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.16em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '38': '9.5rem',
        '46': '11.5rem',
      },
      maxWidth: {
        'site': '1440px',
        'prose-narrow': '760px',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      transitionTimingFunction: {
        'studio': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'marquee': 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
