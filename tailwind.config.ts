import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Surfaces ─────────────────────────────
        bg:     '#030303',  // page background
        s1:     '#111111',  // cards
        s2:     '#1a1a1a',  // hover
        s3:     '#242424',  // elevated
        s4:     '#2e2e2e',  // tooltips / popovers
        s5:     '#383838',  // highest surface

        // ── Foreground ────────────────────────────
        fg:     '#ededed',  // primary text
        muted:  '#8a8a8a',  // secondary text
        dim:    '#4a4a4a',  // tertiary / disabled
        subtle: '#2a2a2a',  // very faint text/icon

        // ── Borders ───────────────────────────────
        border:        'rgba(255,255,255,0.07)',
        'border-hover':'rgba(255,255,255,0.14)',
        'border-focus':'rgba(255,255,255,0.25)',

        // ── Overlays ──────────────────────────────
        overlay:    'rgba(3,3,3,0.82)',
        'overlay-sm':'rgba(3,3,3,0.5)',
        'overlay-lg':'rgba(3,3,3,0.95)',

        // ── Accents ───────────────────────────────
        green:  '#4ade80',  // done
        blue:   '#66b2ff',  // in progress
        purple: '#c084fc',  // epic
        amber:  '#fbbf24',  // warning
        red:    '#f87171',  // error / destructive
        cyan:   '#22d3ee',  // info / highlight
        pink:   '#f472b6',  // decorative
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
