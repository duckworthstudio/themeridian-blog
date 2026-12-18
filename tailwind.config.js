/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        accent: 'var(--accent)',
        champagne: 'var(--champagne)',
        muted: 'var(--muted)',
        /* Compatibility aliases */
        surface: 'var(--bg)',
        border: 'color-mix(in srgb, var(--muted) 22%, transparent)',
        heading: 'var(--fg)',
        body: 'color-mix(in srgb, var(--fg) 88%, transparent)',
        ink: 'var(--fg)',
        rule: 'color-mix(in srgb, var(--muted) 22%, transparent)',
        wash: 'color-mix(in srgb, var(--champagne) 16%, var(--bg))',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-editorial)', 'Georgia', 'serif'],
        serif: ['var(--font-editorial)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
