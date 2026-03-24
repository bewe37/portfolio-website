'use client'

import { NodeProps, Handle, Position } from '@xyflow/react'
import { SKILLS } from '@/lib/data'

const handleStyle = {
  width: 8, height: 8,
  background: '#030303',
  border: '2px solid rgba(255,255,255,0.22)',
  borderRadius: '50%',
}

export function SkillsNode({ data }: NodeProps) {
  const delay = (data as { animDelay?: number }).animDelay ?? 0

  return (
    <div className="node-card" style={{ animationDelay: `${delay}ms`, position: 'relative' }}>
      <Handle type="target" position={Position.Left} style={handleStyle} />

      {/* header */}
      <div className="flex items-center gap-[5px] font-mono text-[10px] text-muted">
        <div className="w-[11px] h-[11px] rounded-[2px] bg-green flex-shrink-0" />
        SKL-008
      </div>

      <div className="text-[13px] font-semibold leading-snug">Technical Arsenal</div>

      {/* skill bars */}
      <div className="flex flex-col gap-[8px] mt-[2px]">
        {SKILLS.map(({ name, pct }) => (
          <div key={name} className="flex items-center gap-[8px]">
            <div className="font-mono text-[9px] text-muted w-[68px] flex-shrink-0">{name}</div>
            <div className="flex-1 h-[3px] bg-s3 rounded-[2px] overflow-hidden">
              <div className="sk-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
