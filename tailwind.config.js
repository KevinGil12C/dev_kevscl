module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#2D3748", // gray-700
        secondary: "#4A5568", // gray-600
        accent: "#3182CE", // blue-600
        
        // Background Colors
        background: "#FFFFFF", // white
        surface: "#F7FAFC", // gray-50
        
        // Text Colors
        'text-primary': "#1A202C", // gray-900
        'text-secondary': "#718096", // gray-500
        
        // Status Colors
        success: "#38A169", // green-500
        warning: "#D69E2E", // yellow-500
        error: "#E53E3E", // red-500
        
        // Border Colors
        border: "#E2E8F0", // gray-200
        
        // Extended Gray Palette for flexibility
        gray: {
          50: "#F7FAFC", // surface
          100: "#EDF2F7",
          200: "#E2E8F0", // border
          300: "#CBD5E0",
          400: "#A0AEC0",
          500: "#718096", // text-secondary
          600: "#4A5568", // secondary
          700: "#2D3748", // primary
          800: "#1A202C", // text-primary
          900: "#171923"
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
        'jetbrains': ['JetBrains Mono', 'monospace']
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700'
      },
      boxShadow: {
        'subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'prominent': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
      },
      transitionDuration: {
        'fast': '200ms',
        'normal': '300ms',
        'slow': '400ms'
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem'
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      }
    }
  },
  plugins: []
}