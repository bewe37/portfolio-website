'use client'

import { useEffect, useRef } from 'react'

const SPACING     = 22    // gap between dots
const DOT_R       = 1.2   // base dot radius
const BASE_A      = 0.13  // base opacity
const PEAK_A      = 0.92  // opacity at cursor center
const GLOW_RADIUS = 180   // flashlight radius in px

export function InteractiveDotBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse     = useRef({ x: -9999, y: -9999 })
  const rafRef    = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx    = canvas.getContext('2d')!

    function resize() {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }

    function draw() {
      const { width, height } = canvas
      const mx = mouse.current.x
      const my = mouse.current.y

      ctx.clearRect(0, 0, width, height)

      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          const dx   = x - mx
          const dy   = y - my
          const dist = Math.sqrt(dx * dx + dy * dy)
          // smooth falloff: cubic ease-out
          const t    = Math.max(0, 1 - dist / GLOW_RADIUS)
          const a    = BASE_A + (PEAK_A - BASE_A) * t * t * t

          ctx.beginPath()
          ctx.arc(x, y, DOT_R, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`
          ctx.fill()
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    function onMove(e: MouseEvent) {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    function onLeave() {
      mouse.current = { x: -9999, y: -9999 }
    }

    resize()
    window.addEventListener('resize',      resize)
    window.addEventListener('mousemove',   onMove)
    window.addEventListener('mouseleave',  onLeave)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize',     resize)
      window.removeEventListener('mousemove',  onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'fixed',
        inset:         0,
        zIndex:        0,
        pointerEvents: 'none',
        background:    '#030303',
      }}
    />
  )
}
