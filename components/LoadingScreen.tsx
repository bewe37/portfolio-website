'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const RAMP = ' .,:;i1tfLCG08@#'
const COLS  = 52
const ROWS  = 70

function imgToAscii(img: HTMLImageElement): string[] {
  const canvas = document.createElement('canvas')
  canvas.width  = COLS
  canvas.height = ROWS
  const ctx = canvas.getContext('2d')!
  ctx.filter = 'saturate(0.15) contrast(1.08)'
  ctx.drawImage(img, 0, 0, COLS, ROWS)
  const { data } = ctx.getImageData(0, 0, COLS, ROWS)
  const lines: string[] = []
  for (let row = 0; row < ROWS; row++) {
    let line = ''
    for (let col = 0; col < COLS; col++) {
      const i   = (row * COLS + col) * 4
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
      line += RAMP[Math.floor((lum / 255) * (RAMP.length - 1))]
    }
    lines.push(line)
  }
  return lines
}

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const wrapRef    = useRef<HTMLDivElement>(null)
  const scanRef    = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [ascii, setAscii] = useState<string[]>([])

  // load image
  useEffect(() => {
    const img   = new Image()
    img.src     = '/images/baby.jpg'
    img.onerror = () => onDone()
    img.onload  = () => setAscii(imgToAscii(img))
  }, [onDone])

  // animate once ascii is ready
  useEffect(() => {
    if (!ascii.length || !containerRef.current || !scanRef.current || !wrapRef.current) return

    const rows    = containerRef.current.querySelectorAll<HTMLElement>('.asc-row')
    const scan    = scanRef.current
    const wrap    = wrapRef.current
    const totalH  = containerRef.current.offsetHeight
    const SCAN_DUR = 2.6   // seconds for scan to cross full image

    gsap.set(rows, { opacity: 0 })
    gsap.set(scan, { opacity: 1, top: 0 })

    // character scramble tweens — one per row, fired in sync with the stagger
    const scrambleTweens = Array.from(rows).map((row, rowIdx) => {
      const finalText = ascii[rowIdx] ?? ''
      const charCount = finalText.length
      const proxy     = { t: 0 }
      const delay     = rowIdx * (SCAN_DUR / ROWS)

      return gsap.to(proxy, {
        t: charCount,
        duration: 0.7,
        delay,
        ease: 'power1.out',
        onUpdate() {
          const resolved = Math.floor(proxy.t)
          let txt = finalText.slice(0, resolved)
          for (let c = resolved; c < charCount; c++) {
            txt += RAMP[Math.floor(Math.random() * RAMP.length)]
          }
          row.textContent = txt
        },
        onComplete() {
          row.textContent = finalText
        },
      })
    })

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrap, {
          opacity: 0,
          duration: 0.5,
          ease: 'power1.in',
          onComplete: onDone,
        })
      },
    })

    // scan line sweeps down
    tl.to(scan, {
      top: totalH,
      duration: SCAN_DUR,
      ease: 'none',
    }, 0)

    // rows fade in staggered, locked to the scan speed
    tl.to(rows, {
      opacity: 1,
      duration: 0.18,
      stagger: { each: SCAN_DUR / ROWS, from: 'start' },
      ease: 'none',
    }, 0)

    // hold until last scramble settles, then a beat before fade
    tl.to({}, { duration: 0.7 })

    return () => {
      tl.kill()
      scrambleTweens.forEach(tw => tw.kill())
    }
  }, [ascii, onDone])

  return (
    <div
      ref={wrapRef}
      style={{
        position:       'fixed',
        inset:          0,
        background:     '#030303',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        zIndex:         9999,
      }}
    >
      {/* ascii art container — relative so scan line is positioned inside it */}
      <div ref={containerRef} style={{ position: 'relative' }}>
        {/* glowing scan line */}
        <div
          ref={scanRef}
          style={{
            position:  'absolute',
            left:      0,
            right:     0,
            height:    2,
            opacity:   0,
            background:'rgba(255,255,255,0.95)',
            boxShadow: '0 0 8px 4px rgba(255,255,255,0.6), 0 0 24px 10px rgba(255,255,255,0.3)',
            zIndex:    2,
            pointerEvents: 'none',
          }}
        />

        {/* rows */}
        <pre
          style={{
            fontFamily:    "'JetBrains Mono', 'Courier New', monospace",
            fontSize:      '7.5px',
            lineHeight:    '1.14',
            letterSpacing: '0.04em',
            color:         'rgba(237,237,237,0.62)',
            userSelect:    'none',
            margin:        0,
          }}
        >
          {ascii.map((line, i) => (
            <div key={i} className="asc-row">{line}</div>
          ))}
        </pre>
      </div>
    </div>
  )
}
