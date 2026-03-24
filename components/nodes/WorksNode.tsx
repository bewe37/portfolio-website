'use client'

import { NodeProps, Handle, Position } from '@xyflow/react'

const handleStyle = {
  width: 8, height: 8,
  background: '#030303',
  border: '2px solid rgba(255,255,255,0.22)',
  borderRadius: '50%',
}

export function WorksNode({ data }: NodeProps) {
  const delay = (data as { animDelay?: number }).animDelay ?? 0

  return (
    <div className="node-card" style={{ animationDelay: `${delay}ms`, position: 'relative' }}>
      <Handle type="target" position={Position.Left}  style={handleStyle} />
      <Handle type="source" position={Position.Right} style={handleStyle} />

      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[5px] font-mono text-[10px] text-muted">
          <div className="w-[11px] h-[11px] rounded-[2px] bg-blue flex-shrink-0" />
          WRK-042
        </div>
        <span className="badge badge-prog">EXPANDED</span>
      </div>

      <div className="text-[13px] font-semibold leading-snug">Selected Works</div>

      <div className="text-[11px] leading-[1.55] text-muted">
        High-fidelity interaction design and spatial computing experiments.
      </div>

      {/* footer */}
      <div className="flex items-center justify-between pt-[8px] border-t border-dashed border-[rgba(255,255,255,0.07)]">
        <span className="font-mono text-[9px] bg-s3 px-[7px] py-[2px] rounded-[4px] text-muted">
          Project Showcase
        </span>
        <span className="text-[10px] text-muted">4 items →</span>
      </div>
    </div>
  )
}
