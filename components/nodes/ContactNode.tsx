'use client'

import { NodeProps, Handle, Position } from '@xyflow/react'

const handleStyle = {
  width: 8, height: 8,
  background: '#030303',
  border: '2px solid rgba(255,255,255,0.22)',
  borderRadius: '50%',
}

export function ContactNode({ data }: NodeProps) {
  const delay = (data as { animDelay?: number }).animDelay ?? 0

  return (
    <div className="node-card" style={{ animationDelay: `${delay}ms`, position: 'relative' }}>
      <Handle type="target" position={Position.Left} style={handleStyle} />

      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[5px] font-mono text-[10px] text-muted">
          <div className="w-[11px] h-[11px] rounded-[2px] bg-blue flex-shrink-0" />
          COM-012
        </div>
        <div className="avail-pill" style={{ fontSize: 8, padding: '2px 6px' }}>
          <div className="avail-dot" />
          Open
        </div>
      </div>

      <div className="text-[13px] font-semibold leading-snug">Let&apos;s Connect</div>

      <div className="text-[11px] leading-[1.55] text-muted">
        Open to full-time and contract roles.
      </div>

      {/* links */}
      <a className="c-link" href="mailto:bryanwinata112@gmail.com">
        <span className="text-[11px] w-[14px] text-center">✉</span>
        bryanwinata112@gmail.com
      </a>
      <a className="c-link" href="https://www.linkedin.com/in/gbryanw/" target="_blank" rel="noopener noreferrer">
        <span className="text-[11px] w-[14px] text-center font-mono text-[9px]">in</span>
        linkedin.com/in/gbryanw/
      </a>
    </div>
  )
}
