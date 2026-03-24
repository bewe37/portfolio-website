'use client'

import { useRef, useCallback, useEffect } from 'react'
import { NodeProps, Handle, Position } from '@xyflow/react'
import { gsap } from 'gsap'
import { ProjectData } from '@/lib/data'

const handleStyle = {
  width: 8, height: 8,
  background: '#030303',
  border: '2px solid rgba(255,255,255,0.22)',
  borderRadius: '50%',
}

const THEMES = {
  amd: {
    gradient: 'radial-gradient(ellipse at 50% 0%, rgba(239,68,68,0.18) 0%, transparent 70%)',
    border:   'rgba(239,68,68,0.35)',
    shadow:   '0 0 24px rgba(239,68,68,0.12)',
  },
  safe: {
    gradient: 'radial-gradient(ellipse at 50% 0%, rgba(34,197,94,0.14) 0%, transparent 70%)',
    border:   'rgba(34,197,94,0.3)',
    shadow:   '0 0 24px rgba(34,197,94,0.1)',
  },
  default: {
    gradient: 'radial-gradient(ellipse at 50% 0%, rgba(192,132,252,0.13) 0%, transparent 70%)',
    border:   'rgba(192,132,252,0.28)',
    shadow:   '0 0 24px rgba(192,132,252,0.1)',
  },
}


export function ProjectNode({ data }: NodeProps) {
  const d            = data as ProjectData
  const theme        = THEMES[d.theme ?? 'default']
  const cardRef      = useRef<HTMLDivElement>(null)
  const hoverOverlay = useRef<HTMLDivElement>(null)
  const dimOverlay   = useRef<HTMLDivElement>(null)
  const prevPowered  = useRef<boolean>(false)

  // Flicker on when powered becomes true
  useEffect(() => {
    const powered = !!d.powered
    if (powered && !prevPowered.current) {
      const tl = gsap.timeline()
      tl.set(dimOverlay.current, { opacity: 1 })
        .to(dimOverlay.current, { opacity: 0.5,  duration: 0.12, ease: 'none' })
        .to(dimOverlay.current, { opacity: 0.95, duration: 0.09, ease: 'none' })
        .to(dimOverlay.current, { opacity: 0.3,  duration: 0.16, ease: 'none' })
        .to(dimOverlay.current, { opacity: 0.85, duration: 0.1,  ease: 'none' })
        .to(dimOverlay.current, { opacity: 0.1,  duration: 0.22, ease: 'none' })
        .to(dimOverlay.current, { opacity: 0.6,  duration: 0.1,  ease: 'none' })
        .to(dimOverlay.current, { opacity: 0,    duration: 0.38, ease: 'power2.out' })
    } else if (!powered && prevPowered.current) {
      gsap.to(dimOverlay.current, { opacity: 1, duration: 0.2 })
    }
    prevPowered.current = powered
  }, [d.powered])

  const onEnter = useCallback(() => {
    if (!d.powered) return
    gsap.to(hoverOverlay.current, { opacity: 1, duration: 0.4, ease: 'power2.out' })
  }, [d.powered])

  const onLeave = useCallback(() => {
    gsap.to(hoverOverlay.current, { opacity: 0, duration: 0.45, ease: 'power2.out' })
  }, [])

  const powered = !!d.powered

  return (
    <div
      ref={cardRef}
      className="node-card flex flex-col gap-[10px]"
      style={{
        animationDelay: `${d.animDelay}ms`,
        position: 'relative',
        cursor: powered ? 'pointer' : 'default',
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* theme hover gradient */}
      <div
        ref={hoverOverlay}
        style={{
          position: 'absolute', inset: 0,
          background: theme.gradient,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 0,
          borderRadius: 20,
        }}
      />

      {/* dim overlay — covers node when unpowered, GSAP flickers it off */}
      <div
        ref={dimOverlay}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(3,3,3,0.72)',
          opacity: powered ? 0 : 1,
          pointerEvents: 'none',
          zIndex: 10,
          borderRadius: 20,
          backdropFilter: powered ? 'none' : 'grayscale(60%)',
          transition: 'backdrop-filter 0.3s',
        }}
      />

      {/* offline hint — only visible when unpowered */}
      {!powered && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 11,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 7, pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'rgba(255,255,255,0.6)', letterSpacing: '1px',
            border: '1px solid rgba(255,255,255,0.22)',
            borderRadius: 5, padding: '4px 10px',
            background: 'rgba(0,0,0,0.4)',
          }}>
            OFFLINE
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 9,
            color: 'rgba(255,255,255,0.32)', letterSpacing: '0.3px',
          }}>
            drag from works to connect
          </div>
        </div>
      )}

      <Handle type="target" position={Position.Left}  style={handleStyle} />
      <Handle type="source" position={Position.Right} style={handleStyle} />

      {/* header */}
      <div className="flex items-center justify-between" style={{ position: 'relative', zIndex: 1 }}>
        <div className="font-mono text-[10px] text-muted">{d.id}</div>
        <span className={`badge badge-${powered ? d.statusCls : 'todo'}`}>
          {powered ? d.status : '—'}
        </span>
      </div>

      {/* image */}
      <div className="t-media" style={{ backgroundImage: `url('${d.img}')`, position: 'relative', zIndex: 1 }} />

      {/* title + desc */}
      <div className="flex flex-col gap-[5px]" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-[14px] font-semibold leading-snug">{d.title}</div>
        <div className="text-[12px] leading-[1.55] text-muted">{d.desc}</div>
      </div>

      {/* footer */}
      <div
        className="flex items-center justify-between pt-[8px] border-t border-dashed border-[rgba(255,255,255,0.07)] mt-auto"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <span className="font-mono text-[9px] bg-s3 px-[7px] py-[2px] rounded-[4px] text-muted">
          {d.role}
        </span>
      </div>
    </div>
  )
}
