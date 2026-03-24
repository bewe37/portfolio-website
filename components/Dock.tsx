'use client'

export function Dock() {
  function onDragStart(e: React.DragEvent) {
    e.dataTransfer.setData('application/reactflow-type', 'led')
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div
      style={{
        position:      'fixed',
        bottom:        20,
        left:          20,
        zIndex:        500,
        background:    'rgba(14,14,14,0.92)',
        border:        '1px solid rgba(255,255,255,0.1)',
        borderRadius:  14,
        padding:       '8px 10px',
        backdropFilter:'blur(20px)',
        boxShadow:     '0 8px 32px rgba(0,0,0,0.7)',
        display:       'flex',
        alignItems:    'center',
        gap:           6,
      }}
    >
      {/* draggable LED */}
      <div
        draggable
        onDragStart={onDragStart}
        title="Drag LED onto the board"
        style={{
          width: 40, height: 48,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 8,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          cursor: 'grab',
          transition: 'background 0.15s, border-color 0.15s',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.background = 'rgba(255,255,255,0.09)'
          el.style.borderColor = 'rgba(255,255,255,0.18)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.background = 'rgba(255,255,255,0.04)'
          el.style.borderColor = 'rgba(255,255,255,0.08)'
        }}
      >
        <svg width="18" height="30" viewBox="0 0 18 30" fill="none">
          <circle cx="9" cy="7"  r="6"  fill="#6a1000" />
          <ellipse cx="6.5" cy="4.5" rx="2" ry="1.5" fill="rgba(255,255,255,0.2)" />
          <rect x="3" y="11" width="12" height="6" rx="1" fill="#591000" />
          <line x1="6"  y1="17" x2="6"  y2="29" stroke="#777" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="17" x2="12" y2="27" stroke="#777" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div style={{
        fontFamily:    'var(--font-mono), monospace',
        fontSize:      8,
        color:         '#3a3a3a',
        lineHeight:    1.4,
        userSelect:    'none',
      }}>
        drag<br />to<br />board
      </div>
    </div>
  )
}
