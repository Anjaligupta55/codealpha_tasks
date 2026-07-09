/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Support class-based dark mode
  theme: {
    extend: {
      colors: {
        // Handcrafted brand color palette built around `#5F5AF6` (Linear's brand violet)
        brand: {
          50: '#EEEDFF',
          100: '#E0DBFF',
          200: '#C3B8FF',
          300: '#A18FFF',
          400: '#8165FA',
          500: '#5F5AF6', // Brand default
          600: '#4842D4',
          700: '#352FA8',
          800: '#25207E',
          900: '#171352',
          950: '#0D0A30',
        },
        // Handcrafted neutral scale for premium light & dark mode surfaces
        neutral: {
          50: '#F8FAFC',  // Canvas light
          100: '#F1F5F9', // Border light/surface hover light
          200: '#E2E8F0', // Border strong light
          300: '#CBD5E1', // Muted text light
          400: '#94A3B8', // Secondary text light
          500: '#64748B', // Body text light
          600: '#475569', // Muted text dark
          700: '#334155', // Secondary text dark
          800: '#1E293B', // Border strong dark
          900: '#0F172A', // Border light dark / Surface dark
          955: '#030712', // Canvas dark
        },
        success: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          800: '#166534',
          900: '#14532D',
          950: '#052E16',
        },
        warning: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
          950: '#451A03',
        },
        error: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
          950: '#450A0A',
        },
        info: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
          950: '#172554',
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ],
      },
      borderRadius: {
        xs: '2px',
        sm: '4px',
        md: '6px', // Default buttons & inputs
        lg: '8px', // Cards & dropdowns
        xl: '12px', // Modals
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        // Combined border shadow
        'border-sm': '0 0 0 1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
