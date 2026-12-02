/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#000000',
        'canvas-elevated': '#070709',
        'canvas-card': '#0c0d11',
        ink: '#ffffff',
        'on-primary': '#000000',
        body: 'rgba(255, 255, 255, 0.72)',
        mute: 'rgba(255, 255, 255, 0.50)',
        faint: 'rgba(255, 255, 255, 0.24)',
        hairline: 'rgba(255, 255, 255, 0.10)',
        'hairline-strong': 'rgba(255, 255, 255, 0.28)',
        accent: '#4d6bff',
        'accent-bright': '#8299ff',
        'accent-soft': 'rgba(77, 107, 255, 0.16)',
        primary: '#ffffff',
      },
      fontFamily: {
        sans: ['"Inter Tight Variable"', '"Inter Tight"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.2, 0.7, 0.1, 1)',
      },
    },
  },
  plugins: [],
}
