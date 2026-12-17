// import type { Config } from 'tailwindcss';

// const config: Config = {
//   darkMode: ['class'],
//   content: [
//     './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/components/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/app/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/entities/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/features/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/widgets/**/*.{js,ts,jsx,tsx,mdx}',
//     './src/shared/**/*.{js,ts,jsx,tsx,mdx}',
//   ],
//   prefix: '',
//   theme: {
//     container: {
//       center: true,
//       padding: '2rem',
//       screens: {
//         '2xl': '1400px',
//       },
//     },
//     extend: {
//       colors: {
//         border: 'hsl(var(--border))',
//         input: 'hsl(var(--input))',
//         ring: 'hsl(var(--ring))',
//         background: 'hsl(var(--background))',
//         foreground: 'hsl(var(--foreground))',
//         primary: {
//           DEFAULT: 'hsl(var(--primary))',
//           foreground: 'hsl(var(--primary-foreground))',
//           50: 'hsl(var(--primary-50))',
//           100: 'hsl(var(--primary-100))',
//           200: 'hsl(var(--primary-200))',
//           300: 'hsl(var(--primary-300))',
//           400: 'hsl(var(--primary-400))',
//           500: 'hsl(var(--primary-500))',
//           600: 'hsl(var(--primary-600))',
//           700: 'hsl(var(--primary-700))',
//           800: 'hsl(var(--primary-800))',
//           900: 'hsl(var(--primary-900))',
//           950: 'hsl(var(--primary-950))',
//         },
//         secondary: {
//           DEFAULT: 'hsl(var(--secondary))',
//           foreground: 'hsl(var(--secondary-foreground))',
//         },
//         destructive: {
//           DEFAULT: 'hsl(var(--destructive))',
//           foreground: 'hsl(var(--destructive-foreground))',
//         },
//         muted: {
//           DEFAULT: 'hsl(var(--muted))',
//           foreground: 'hsl(var(--muted-foreground))',
//         },
//         accent: {
//           DEFAULT: 'hsl(var(--accent))',
//           foreground: 'hsl(var(--accent-foreground))',
//         },
//         popover: {
//           DEFAULT: 'hsl(var(--popover))',
//           foreground: 'hsl(var(--popover-foreground))',
//         },
//         card: {
//           DEFAULT: 'hsl(var(--card))',
//           foreground: 'hsl(var(--card-foreground))',
//         },
//         success: {
//           DEFAULT: 'hsl(var(--success))',
//           foreground: 'hsl(var(--success-foreground))',
//         },
//         warning: {
//           DEFAULT: 'hsl(var(--warning))',
//           foreground: 'hsl(var(--warning-foreground))',
//         },
//         error: {
//           DEFAULT: 'hsl(var(--error))',
//           foreground: 'hsl(var(--error-foreground))',
//         },
//         info: {
//           DEFAULT: 'hsl(var(--info))',
//           foreground: 'hsl(var(--info-foreground))',
//         },
//       },
//       borderRadius: {
//         lg: 'var(--radius)',
//         md: 'calc(var(--radius) - 2px)',
//         sm: 'calc(var(--radius) - 4px)',
//       },
//       fontFamily: {
//         sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
//         mono: ['var(--font-mono)', 'monospace'],
//       },
//       fontSize: {
//         xs: ['0.75rem', { lineHeight: '1rem' }],
//         sm: ['0.875rem', { lineHeight: '1.25rem' }],
//         base: ['1rem', { lineHeight: '1.5rem' }],
//         lg: ['1.125rem', { lineHeight: '1.75rem' }],
//         xl: ['1.25rem', { lineHeight: '1.75rem' }],
//         '2xl': ['1.5rem', { lineHeight: '2rem' }],
//         '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
//         '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
//         '5xl': ['3rem', { lineHeight: '1' }],
//       },
//       spacing: {
//         '18': '4.5rem',
//         '88': '22rem',
//         '128': '32rem',
//       },
//       keyframes: {
//         'accordion-down': {
//           from: { height: '0' },
//           to: { height: 'var(--radix-accordion-content-height)' },
//         },
//         'accordion-up': {
//           from: { height: 'var(--radix-accordion-content-height)' },
//           to: { height: '0' },
//         },
//         'slide-in-right': {
//           '0%': { transform: 'translateX(100%)' },
//           '100%': { transform: 'translateX(0)' },
//         },
//         'slide-out-right': {
//           '0%': { transform: 'translateX(0)' },
//           '100%': { transform: 'translateX(100%)' },
//         },
//         'fade-in': {
//           '0%': { opacity: '0' },
//           '100%': { opacity: '1' },
//         },
//         'fade-out': {
//           '0%': { opacity: '1' },
//           '100%': { opacity: '0' },
//         },
//         'zoom-in': {
//           '0%': { transform: 'scale(0.95)', opacity: '0' },
//           '100%': { transform: 'scale(1)', opacity: '1' },
//         },
//         'zoom-out': {
//           '0%': { transform: 'scale(1)', opacity: '1' },
//           '100%': { transform: 'scale(0.95)', opacity: '0' },
//         },
//         'spin-slow': {
//           '0%': { transform: 'rotate(0deg)' },
//           '100%': { transform: 'rotate(360deg)' },
//         },
//         'pulse-slow': {
//           '0%, 100%': { opacity: '1' },
//           '50%': { opacity: '0.5' },
//         },
//       },
//       animation: {
//         'accordion-down': 'accordion-down 0.2s ease-out',
//         'accordion-up': 'accordion-up 0.2s ease-out',
//         'slide-in-right': 'slide-in-right 0.3s ease-out',
//         'slide-out-right': 'slide-out-right 0.3s ease-in',
//         'fade-in': 'fade-in 0.2s ease-in',
//         'fade-out': 'fade-out 0.2s ease-out',
//         'zoom-in': 'zoom-in 0.2s ease-out',
//         'zoom-out': 'zoom-out 0.2s ease-in',
//         'spin-slow': 'spin-slow 3s linear infinite',
//         'pulse-slow': 'pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
//       },
//       boxShadow: {
//         sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
//         DEFAULT:
//           '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
//         md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
//         lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
//         xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
//         '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
//         inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
//       },
//       zIndex: {
//         '60': '60',
//         '70': '70',
//         '80': '80',
//         '90': '90',
//         '100': '100',
//       },
//     },
//   },
//   plugins: [require('tailwindcss-animate'), require('@tailwindcss/typography')],
// };

// export default config;
