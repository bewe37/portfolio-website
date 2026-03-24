'use client'

import { Handle, Position, NodeProps } from '@xyflow/react'

export function PowerNode({ data }: NodeProps) {
  return (
    <div
      style={{
        background: '#0e0e0e',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 10,
        padding: '10px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        position: 'relative',
        userSelect: 'none',
        cursor: 'grab',
        boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#4a4a4a', letterSpacing: '1.2px' }}>
        PWR SOURCE
      </div>

      {/* + terminal */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 22, height: 22, borderRadius: '50%',
          background: 'rgba(74,222,128,0.1)',
          border: '1px solid rgba(74,222,128,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', fontSize: 13, color: '#4ade80', lineHeight: 1,
        }}>+</div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#5a5a5a' }}>ANODE</span>
      </div>

      {/* − terminal */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 22, height: 22, borderRadius: '50%',
          background: 'rgba(248,113,113,0.08)',
          border: '1px solid rgba(248,113,113,0.38)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'monospace', fontSize: 14, color: '#f87171', lineHeight: 1,
        }}>−</div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#5a5a5a' }}>CATHODE</span>
      </div>

      {/* + source handle */}
      <Handle
        type="source"
        position={Position.Right}
        id="plus"
        style={{
          top: '42%',
          width: 8, height: 8,
          background: '#030303',
          border: '2px solid rgba(74,222,128,0.6)',
        }}
      />
      {/* − source handle */}
      <Handle
        type="source"
        position={Position.Right}
        id="minus"
        style={{
          top: '70%',
          width: 8, height: 8,
          background: '#030303',
          border: '2px solid rgba(248,113,113,0.5)',
        }}
      />
    </div>
  )
}
