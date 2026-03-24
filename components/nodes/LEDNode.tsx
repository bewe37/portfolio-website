'use client'

import { useEffect, useRef } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'
import { gsap } from 'gsap'

export function LEDNode({ data }: NodeProps) {
  const lit     = !!(data as { lit?: boolean }).lit
  const glowRef = useRef<HTMLDivElement>(null)
  const prevLit = useRef(false)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return

    if (lit && !prevLit.current) {
      // flicker on → settle into breathing pulse
      gsap.killTweensOf(el)
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(el, {
            opacity:  0.45,
            scale:    0.88,
            duration: 2,
            repeat:   -1,
            yoyo:     true,
            ease:     'sine.inOut',
          })
        },
      })
      tl.set(el,  { opacity: 0.9,  scale: 1 })
        .to(el,   { opacity: 0.15, duration: 0.07, ease: 'none' })
        .to(el,   { opacity: 1,    duration: 0.05, ease: 'none' })
        .to(el,   { opacity: 0.3,  duration: 0.1,  ease: 'none' })
        .to(el,   { opacity: 0.95, duration: 0.06, ease: 'none' })
        .to(el,   { opacity: 0.6,  duration: 0.18, ease: 'none' })
        .to(el,   { opacity: 0.8,  duration: 0.3,  ease: 'power2.out' })
    } else if (!lit && prevLit.current) {
      gsap.killTweensOf(el)
      gsap.to(el, { opacity: 0, scale: 1, duration: 0.25, ease: 'power2.in' })
    }

    prevLit.current = lit
  }, [lit])

  return (
    <div style={{ position: 'relative', width: 30, cursor: 'grab', userSelect: 'none' }}>

      {/* glow bloom — GSAP animates this */}
      <div
        ref={glowRef}
        style={{
          position:     'absolute',
          top:          -14,
          left:         '50%',
          transform:    'translateX(-50%)',
          width:        56,
          height:       56,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(255,100,20,0.9) 0%, rgba(255,60,0,0.4) 45%, transparent 70%)',
          filter:       'blur(10px)',
          opacity:      0,
          pointerEvents:'none',
          zIndex:       -1,
        }}
      />

      <svg
        width="30" height="66"
        viewBox="0 0 30 66"
        fill="none"
        style={{ overflow: 'visible' }}
      >
        {/* dome */}
        <circle cx="15" cy="13" r="10" fill={lit ? '#ff5520' : '#6a1000'} style={{ transition: 'fill 0.3s' }} />

        {/* dome shine */}
        <ellipse cx="11" cy="9" rx="3" ry="2.5" fill="rgba(255,255,255,0.22)" />

        {/* body */}
        <rect x="5" y="18" width="20" height="9" rx="1.5" fill={lit ? '#cc3a0c' : '#591000'} style={{ transition: 'fill 0.3s' }} />

        {/* flat notch right = cathode side */}
        <rect x="18" y="18" width="7" height="9" rx="1" fill={lit ? '#b02800' : '#450d00'} style={{ transition: 'fill 0.3s' }} />

        {/* base rim */}
        <rect x="3" y="26" width="24" height="2.5" rx="1" fill={lit ? '#aa2600' : '#420d00'} style={{ transition: 'fill 0.3s' }} />

        {/* anode leg — left, longer */}
        <line x1="10" y1="28.5" x2="10" y2="62" stroke="#777" strokeWidth="1.8" strokeLinecap="round" />
        {/* cathode leg — right, slightly shorter */}
        <line x1="20" y1="28.5" x2="20" y2="59" stroke="#777" strokeWidth="1.8" strokeLinecap="round" />

        {/* + / − labels */}
        <text x="2"  y="63" fill="rgba(74,222,128,0.65)"  fontSize="5.5" fontFamily="monospace">+</text>
        <text x="21" y="59" fill="rgba(248,113,113,0.65)" fontSize="5.5" fontFamily="monospace">−</text>
      </svg>

      {/* anode handle — left leg tip */}
      <Handle
        type="target"
        position={Position.Bottom}
        id="anode"
        style={{
          left: 10, bottom: 4, top: 'auto',
          width: 7, height: 7,
          background: '#030303',
          border: '2px solid rgba(74,222,128,0.6)',
          transform: 'translateX(-50%)',
        }}
      />
      {/* cathode handle — right leg tip */}
      <Handle
        type="target"
        position={Position.Bottom}
        id="cathode"
        style={{
          left: 20, bottom: 7, top: 'auto',
          width: 7, height: 7,
          background: '#030303',
          border: '2px solid rgba(248,113,113,0.55)',
          transform: 'translateX(-50%)',
        }}
      />
    </div>
  )
}
