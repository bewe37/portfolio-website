'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { NodeProps, Handle, Position } from '@xyflow/react'

const handleStyle = {
  width: 8, height: 8,
  background: '#030303',
  border: '2px solid rgba(255,255,255,0.22)',
  borderRadius: '50%',
}

const CAREER = [
  {
    role: 'Product Design Intern',
    company: 'AMD',
    period: 'Jan 2025 – Present',
    desc: 'Overlay UX rework & design system foundation.',
    active: true,
  },
  {
    role: 'Freelance UI Designer',
    company: 'Self-employed',
    period: '2023 – 2024',
    desc: 'Web & mobile interfaces for early-stage startups.',
    active: false,
  },
  {
    role: 'Design Lead',
    company: 'University Project',
    period: '2022 – 2023',
    desc: 'Led design for a campus navigation app.',
    active: false,
  },
]

const STACK = [
  { key: 'runtime',  value: 'Next.js 15  ·  Turbopack',   color: '#ededed' },
  { key: 'canvas',   value: 'React Flow (@xyflow)',         color: '#ededed' },
  { key: 'styling',  value: 'Tailwind CSS',                 color: '#ededed' },
  { key: 'language', value: 'TypeScript',                   color: '#67e8f9' },
  { key: 'editor',   value: 'VSCode + Claude Code',         color: '#c084fc' },
]

const LOGS = [
  { value: 'ai.prompts_this_session:    247',  color: '#c084fc' },
  { value: 'coffee.consumed:            ∞ cups',color: '#fb923c' },
  { value: 'tabs.open:                  23',   color: '#facc15' },
  { value: 'bugs.created > bugs.fixed   // true', color: '#f87171' },
  { value: "sleep.hours:                null", color: '#94a3b8' },
  { value: "css.center.vertically:      false // always", color: '#f87171' },
  { value: "console.log('why does this work?')", color: '#4ade80' },
]

export function AboutNode({ data }: NodeProps) {
  const delay = (data as { animDelay?: number }).animDelay ?? 0
  const [expanded, setExpanded]     = useState(false)
  const [diagOpen, setDiagOpen]     = useState(false)
  const [diagClosing, setDiagClosing] = useState(false)
  const [tooltipVisible, setTooltipVisible] = useState(false)

  function toggle(e: React.MouseEvent) {
    e.stopPropagation()
    setExpanded(v => !v)
  }

  function toggleDiag(e: React.MouseEvent) {
    e.stopPropagation()
    if (diagOpen) {
      setDiagClosing(true)
      setTimeout(() => { setDiagOpen(false); setDiagClosing(false) }, 220)
    } else {
      setDiagOpen(true)
    }
  }

  return (
    <div className="node-card epic" style={{ animationDelay: `${delay}ms`, position: 'relative' }}>
      <Handle type="source" position={Position.Right} style={handleStyle} />

      {/* ── EASTER EGG: mystery red port ── */}
      <div
        style={{
          position: 'absolute',
          left: -5,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 20,
        }}
        onMouseEnter={() => setTooltipVisible(true)}
        onMouseLeave={() => setTooltipVisible(false)}
      >
        {/* tooltip */}
        {tooltipVisible && (
          <div style={{
            position: 'absolute',
            left: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            background: '#1a0a0a',
            border: '1px solid rgba(239,68,68,0.4)',
            borderRadius: 5,
            padding: '3px 7px',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: '#f87171',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            letterSpacing: '0.3px',
          }}>
            ???
          </div>
        )}
        {/* red port button */}
        <button
          onClick={toggleDiag}
          style={{
            width: 10, height: 10,
            borderRadius: '50%',
            background: diagOpen ? '#ef4444' : '#7f1d1d',
            border: `2px solid ${diagOpen ? 'rgba(239,68,68,0.7)' : 'rgba(239,68,68,0.35)'}`,
            cursor: 'pointer',
            padding: 0,
            display: 'block',
            transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
            boxShadow: diagOpen ? '0 0 8px rgba(239,68,68,0.6)' : 'none',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.background = '#ef4444'
            ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 8px rgba(239,68,68,0.5)'
          }}
          onMouseLeave={e => {
            if (!diagOpen) {
              (e.currentTarget as HTMLButtonElement).style.background = '#7f1d1d'
              ;(e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'
            }
          }}
        />
      </div>

      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[5px] font-mono text-[10px] text-muted">
          <div className="w-[11px] h-[11px] rounded-[2px] bg-purple flex-shrink-0" />
          CORE-001
        </div>
        <span className="badge badge-epic-s">ACTIVE</span>
      </div>

      {/* identity */}
      <div>
        <div className="text-[9px] font-semibold text-purple tracking-[0.6px] mb-[3px] uppercase">
          IDENTITY
        </div>
        <div className="text-[20px] font-semibold leading-tight tracking-tight">Product Designer</div>
        <div className="text-[11px] leading-[1.55] text-muted mt-[6px]">
          Designing intuitive interfaces and design systems that make complex products easier to understand and use.
        </div>
      </div>

      {/* availability */}
      <div className="avail-pill">
        <div className="avail-dot" />
        Available for work
      </div>

      {/* system diagnostics easter egg — floating panel */}
      {diagOpen && (
        <div
          className={diagClosing ? 'career-timeline-out' : 'career-entry'}
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: -8,
            width: 268,
            zIndex: 999,
            background: '#0d0d0d',
            border: '1px solid rgba(239,68,68,0.28)',
            borderRadius: 9,
            overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(0,0,0,0.9), 0 0 0 1px rgba(239,68,68,0.08)',
          }}
        >
          {/* title bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 10px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(239,68,68,0.06)' }}>
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 5px rgba(239,68,68,0.6)' }} />
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#3a3a3a' }} />
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#3a3a3a' }} />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#f87171', letterSpacing: '0.4px', marginLeft: 2 }}>
              sys_diagnostics  —  v0.0.1
            </span>
          </div>

          <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* stack section */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#4a4a4a', letterSpacing: '0.5px', marginBottom: 5 }}>
                {'// TECH_STACK'}
              </div>
              {STACK.map((s, i) => (
                <div key={i} className="career-entry" style={{ animationDelay: `${i * 40}ms`, display: 'flex', gap: 0, marginBottom: 3 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#4a4a4a', minWidth: 62 }}>{s.key}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#3a3a3a', marginRight: 5 }}>{'→'}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>

            {/* divider */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} />

            {/* logs section */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#4a4a4a', letterSpacing: '0.5px', marginBottom: 5 }}>
                {'// RUNTIME_LOGS'}
              </div>
              {LOGS.map((l, i) => (
                <div key={i} className="career-entry" style={{ animationDelay: `${(STACK.length + i) * 40}ms`, display: 'flex', gap: 6, marginBottom: 3, alignItems: 'baseline' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#3a3a3a', flexShrink: 0 }}>{`>`}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: l.color }}>{l.value}</span>
                </div>
              ))}
            </div>

            {/* footer hint */}
            <div style={{ borderTop: '1px solid rgba(239,68,68,0.08)', paddingTop: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#3a3a3a' }}>
                {'// click the ● port to close'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* expand toggle + career timeline grouped so no extra gap between them */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between font-mono"
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 6,
          cursor: 'pointer',
          padding: '6px 9px',
          transition: 'background 0.15s, border-color 0.15s',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)'
          ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.13)'
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.03)'
          ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.07)'
        }}
      >
        <span style={{ fontSize: 10, color: '#4ade80', lineHeight: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
          <span style={{ opacity: 0.5 }}>{'>'}</span>
          <span>./career.sh --exp</span>
        </span>
        <span style={{ fontSize: 9, color: '#6a6a6a', letterSpacing: '0.3px', lineHeight: 1 }}>
          {expanded ? '[− COLLAPSE]' : '[+ EXPAND]'}
        </span>
      </button>

      {/* career timeline */}
      <div
        className="grid"
        style={{
          gridTemplateRows: expanded ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.35s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
            <div className="flex flex-col gap-[8px] pt-[12px]">
              {CAREER.map((entry, i) => (
                <motion.div
                  key={i}
                  className="flex gap-[10px]"
                  initial={false}
                  animate={expanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                  transition={{ delay: expanded ? i * 0.07 : 0, type: 'spring', stiffness: 380, damping: 28 }}
                >
                  {/* timeline line */}
                  <div className="flex flex-col items-center flex-shrink-0" style={{ width: 12 }}>
                    <div style={{
                      width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
                      background: entry.active ? '#c084fc' : 'rgba(255,255,255,0.18)',
                      border: entry.active ? '1px solid rgba(192,132,252,0.5)' : '1px solid rgba(255,255,255,0.12)',
                      marginTop: 2,
                    }} />
                    {i < CAREER.length - 1 && (
                      <div style={{ width: 1, flex: 1, background: 'rgba(255,255,255,0.07)', marginTop: 4 }} />
                    )}
                  </div>

                  {/* content */}
                  <div className="flex flex-col gap-[2px] pb-[4px]">
                    <div className="text-[11px] font-semibold leading-tight" style={{ color: entry.active ? '#ededed' : '#aaaaaa' }}>
                      {entry.role}
                    </div>
                    <div className="flex items-center gap-[5px]">
                      <span className="font-mono text-[9px]" style={{ color: entry.active ? '#c084fc' : '#6a6a6a' }}>
                        {entry.company}
                      </span>
                      <span className="font-mono text-[9px]" style={{ color: '#5a5a5a' }}>·</span>
                      <span className="font-mono text-[9px]" style={{ color: '#7a7a7a' }}>{entry.period}</span>
                    </div>
                    <div className="text-[10px] leading-[1.5] mt-[1px]" style={{ color: '#7a7a7a' }}>{entry.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
        </div>
      </div>
      </div>{/* end expand group */}

      {/* ── POWER RAIL ── */}
      <div style={{
        marginTop: 4,
        paddingTop: 10,
        borderTop: '1px dashed rgba(255,255,255,0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
      }}>
        {/* VCC terminal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{
            width: 16, height: 16, borderRadius: '50%',
            background: 'rgba(74,222,128,0.1)',
            border: '1px solid rgba(74,222,128,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, color: '#4ade80', fontFamily: 'monospace', lineHeight: 1,
            boxShadow: '0 0 6px rgba(74,222,128,0.15)',
          }}>+</div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#4ade80', letterSpacing: '0.5px', opacity: 0.7 }}>VCC</span>
        </div>

        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7, color: '#6a6a6a', letterSpacing: '1.5px' }}>PWR</span>

        {/* GND terminal */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#f87171', letterSpacing: '0.5px', opacity: 0.7 }}>GND</span>
          <div style={{
            width: 16, height: 16, borderRadius: '50%',
            background: 'rgba(248,113,113,0.08)',
            border: '1px solid rgba(248,113,113,0.35)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, color: '#f87171', fontFamily: 'monospace', lineHeight: 1,
            boxShadow: '0 0 6px rgba(248,113,113,0.1)',
          }}>−</div>
        </div>
      </div>

      {/* power handles at bottom */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="plus"
        style={{
          left: '22%', bottom: 0, top: 'auto',
          width: 8, height: 8,
          background: '#030303',
          border: '2px solid rgba(74,222,128,0.55)',
        }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="minus"
        style={{
          left: '78%', bottom: 0, top: 'auto',
          width: 8, height: 8,
          background: '#030303',
          border: '2px solid rgba(248,113,113,0.45)',
        }}
      />
    </div>
  )
}
