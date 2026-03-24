'use client'

import { useEffect, useRef, useState } from 'react'

const CHARS   = '!@#$%^&*[]{}|01░▒▓<>?/\\~;:ABCDEFabcdef'
const CELL    = 12
const WAVE_MS = 2600

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}

function rndChar() { return CHARS[Math.floor(Math.random() * CHARS.length)] }

export function AsciiDissolve({ onReady }: { onReady: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [showRestart, setShowRestart] = useState(false)
  const [showPunt,    setShowPunt]    = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx    = canvas.getContext('2d')!
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight

    const cols    = Math.ceil(canvas.width  / CELL)
    const rows    = Math.ceil(canvas.height / CELL)
    const diagMax = (rows - 1) + (cols - 1)
    const chars   = Array.from({ length: cols * rows }, rndChar)
    const active  = new Uint8Array(cols * rows) // 0 = not yet, 1 = active

    const start = performance.now()
    let rafId: number
    let finished = false

    function draw(now: number) {
      const elapsed  = now - start
      const progress = Math.min(elapsed / WAVE_MS, 1)
      const waveDiag = easeInOut(progress) * (diagMax + 6)

      // solid black background — no transparency
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.font         = `${CELL - 1}px 'JetBrains Mono', monospace`
      ctx.textAlign    = 'center'
      ctx.textBaseline = 'middle'

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx  = row * cols + col
          const diag = row + col

          if (diag <= waveDiag) active[idx] = 1
          if (!active[idx]) continue

          // occasional char drift for glitch feel
          if (Math.random() < 0.006) chars[idx] = rndChar()

          // color: white near wave front → red behind
          const cellP = diag / diagMax
          const g     = Math.floor(255 * Math.max(0, 1 - cellP * 2.4))
          ctx.fillStyle = `rgb(255,${g},${g})`
          ctx.fillText(chars[idx], col * CELL + CELL / 2, row * CELL + CELL / 2)
        }
      }

      if (progress >= 1 && !finished) {
        finished = true
        setShowRestart(true)
        onReady()
        setTimeout(() => setShowPunt(true), 1200)
        return
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafId)
  }, [onReady])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999 }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />

      {showRestart && (
        <div style={{
          position:       'fixed',
          inset:          0,
          zIndex:         10000,
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            12,
          animation:      'node-in 0.6s ease both',
          pointerEvents:  'none',
        }}>
          {/* backdrop card so text is legible over ASCII chaos */}
          <div style={{
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            gap:            12,
            background:     'rgba(0,0,0,0.75)',
            border:         '1px solid rgba(255,48,48,0.2)',
            borderRadius:   12,
            padding:        '28px 40px',
            backdropFilter: 'blur(8px)',
            pointerEvents:  'all',
          }}>
            <div style={{
              fontFamily:    'var(--font-mono), monospace',
              fontSize:      10,
              letterSpacing: '3px',
              color:         'rgba(255,80,80,0.8)',
            }}>⚡ REVERSE POLARITY</div>

            <div style={{
              fontFamily:    'var(--font-mono), monospace',
              fontSize:      22,
              fontWeight:    700,
              color:         '#ff4040',
              letterSpacing: '2px',
              textShadow:    '0 0 24px rgba(255,0,0,0.5)',
            }}>SYSTEM DESTROYED</div>

            {showPunt && (
              <div style={{
                fontFamily:    'var(--font-mono), monospace',
                fontSize:      11,
                color:         'rgba(255,255,255,0.5)',
                letterSpacing: '0.3px',
                animation:     'node-in 0.5s ease both',
              }}>
                how dare you fry my LED. that was expensive.
              </div>
            )}

            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop:     8,
                fontFamily:    'var(--font-mono), monospace',
                fontSize:      10,
                letterSpacing: '2px',
                color:         '#ff4040',
                background:    'transparent',
                border:        '1px solid rgba(255,48,48,0.4)',
                borderRadius:  6,
                padding:       '7px 22px',
                cursor:        'pointer',
                transition:    'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.background  = 'rgba(255,48,48,0.12)'
                el.style.borderColor = 'rgba(255,48,48,0.8)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLButtonElement
                el.style.background  = 'transparent'
                el.style.borderColor = 'rgba(255,48,48,0.4)'
              }}
            >
              RESTART SYSTEM
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
