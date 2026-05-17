/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg:     'rgb(var(--bg)    / <alpha-value>)',
        ink:    'rgb(var(--ink)   / <alpha-value>)',
        paper:  'rgb(var(--paper) / <alpha-value>)',
        line:   'rgb(var(--line)  / <alpha-value>)',
        edge:   'rgb(var(--edge)  / <alpha-value>)',
        dust:   'rgb(var(--dust)  / <alpha-value>)',
        fg:     'rgb(var(--fg)    / <alpha-value>)',
        accent: 'rgb(var(--accent)/ <alpha-value>)',
      },
      fontFamily: {
        display: ["'Fraunces'", 'ui-serif', 'serif'],
        sans:    ["'Geist'",    'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono:    ["'JetBrains Mono'", 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
