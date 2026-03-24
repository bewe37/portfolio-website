'use client'

import { EdgeProps } from '@xyflow/react'

function cordPath(sx: number, sy: number, tx: number, ty: number) {
  const dx   = tx - sx
  const dy   = ty - sy
  const dist = Math.hypot(dx, dy)
  const sag  = Math.min(60, Math.max(18, dist * 0.12))
  // Control points stay close to sy/ty so cord leaves handles horizontally,
  // then the midpoint sags — like a real hanging cable
  const cp1x = sx + dx * 0.42
  const cp1y = sy + dy * 0.1 + sag
  const cp2x = sx + dx * 0.58
  const cp2y = ty - dy * 0.1 + sag
  return `M ${sx} ${sy} C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${tx} ${ty}`
}

export function FlowEdge({
  id,
  sourceX, sourceY,
  targetX, targetY,
  data,
}: EdgeProps) {
  const isLit = (data as { lit?: boolean })?.lit
  const d = cordPath(sourceX, sourceY, targetX, targetY)

  return (
    // Delay edges until nodes have finished their entrance animation
    <g>
      {/* outer shadow */}
      <path d={d} fill="none" stroke="rgba(0,0,0,0.85)"
        strokeWidth={isLit ? 6 : 5} strokeLinecap="round" />
      {/* cord body */}
      <path id={id} d={d} fill="none"
        stroke={isLit ? 'rgba(90,90,90,0.95)' : 'rgba(52,52,52,0.9)'}
        strokeWidth={isLit ? 3.5 : 3} strokeLinecap="round"
        style={{ transition: 'stroke 0.25s, stroke-width 0.25s' }} />
      {/* highlight */}
      <path d={d} fill="none"
        stroke={isLit ? 'rgba(160,160,160,0.45)' : 'rgba(110,110,110,0.28)'}
        strokeWidth={1} strokeLinecap="round"
        style={{ transition: 'stroke 0.25s', pointerEvents: 'none' }} />
    </g>
  )
}
