/**
 * Tokens trasladados desde design-tokens.json (identidad KOOL Center).
 * Los nombres siguen la ruta del token original para que cada clase sea trazable.
 */
export default {
  content: ['./index.html', './cal.html', './src/**/*.{js,html}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        background: {
          base: '#FFFFFF',
          blush: '#EFD8CF',
          muted: '#F4E9E3',
          inverse: '#111111',
        },
        text: {
          primary: '#111111',
          secondary: '#5B5552',
          ondark: '#FFFFFF',
        },
        accent: {
          primary: '#D79685',
          deep: '#C07E6C',
        },
        border: {
          hairline: 'rgba(17, 17, 17, 0.14)',
          'hairline-dark': 'rgba(255, 255, 255, 0.22)',
        },
      },
      fontFamily: {
        sans: ['Aeonik', 'Arial', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 7.2vw, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'display-l': ['clamp(2.25rem, 4.4vw, 4.5rem)', { lineHeight: '0.96', letterSpacing: '-0.015em' }],
        'display-m': ['clamp(1.75rem, 2.6vw, 2.5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        lead: ['19px', { lineHeight: '1.5' }],
        body: ['16px', { lineHeight: '1.6' }],
      },
      spacing: {
        gutter: '40px',
        header: '88px',
      },
      borderRadius: {
        none: '0',
      },
      boxShadow: {
        none: 'none',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
    },
  },
  plugins: [],
};
