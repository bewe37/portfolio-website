'use client'

import { useCallback, useState, useRef, useEffect } from 'react'
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  MiniMap,
  Node,
  Connection,
  ReactFlowInstance,
} from '@xyflow/react'
import { gsap } from 'gsap'
import { InteractiveDotBg } from '@/components/InteractiveDotBg'

import { initialNodes, initialEdges } from '@/lib/data'
import { caseStudies, CaseStudy } from '@/lib/caseStudyData'
import { FlowEdge }    from '@/components/edges/FlowEdge'
import { AboutNode }   from '@/components/nodes/AboutNode'
import { WorksNode }   from '@/components/nodes/WorksNode'
import { ProjectNode } from '@/components/nodes/ProjectNode'
import { SkillsNode }  from '@/components/nodes/SkillsNode'
import { ContactNode } from '@/components/nodes/ContactNode'
import { LEDNode }     from '@/components/nodes/LEDNode'
import { Header }      from '@/components/Header'
import { CaseStudyModal } from '@/components/CaseStudyModal'
import { Dock }        from '@/components/Dock'
import { AsciiDissolve } from '@/components/AsciiDissolve'

const nodeTypes = {
  about:   AboutNode,
  works:   WorksNode,
  project: ProjectNode,
  skills:  SkillsNode,
  contact: ContactNode,
  led:     LEDNode,
}
const edgeTypes = { flow: FlowEdge }

export function BoardView() {
  const rfInstance  = useRef<ReactFlowInstance | null>(null)
  const boardRef    = useRef<HTMLDivElement>(null)
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [zoom, setZoom]           = useState(0.75)
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null)
  const [exploded, setExploded]   = useState(false)
  const explodedRef = useRef(false)

  // Sync powered state for project nodes
  useEffect(() => {
    const connected = new Set(edges.filter(e => e.source === 'works').map(e => e.target))
    setNodes(nds => nds.map(n => {
      if (n.type !== 'project') return n
      const powered = connected.has(n.id)
      if ((n.data as { powered?: boolean }).powered === powered) return n
      return { ...n, data: { ...n.data, powered } }
    }))
  }, [edges, setNodes])

  // LED polarity detection
  useEffect(() => {
    const ledNodes = nodes.filter(n => n.type === 'led')
    for (const led of ledNodes) {
      const anodeEdge   = edges.find(e => e.target === led.id && e.targetHandle === 'anode')
      const cathodeEdge = edges.find(e => e.target === led.id && e.targetHandle === 'cathode')

      if (!anodeEdge || !cathodeEdge) {
        // not fully connected — ensure unlit
        if ((led.data as { lit?: boolean }).lit) {
          setNodes(nds => nds.map(n => n.id === led.id ? { ...n, data: { ...n.data, lit: false } } : n))
        }
        continue
      }

      const anodeOnPlus    = anodeEdge.sourceHandle   === 'plus'
      const cathodeOnMinus = cathodeEdge.sourceHandle === 'minus'

      if (anodeOnPlus && cathodeOnMinus) {
        // correct polarity — light up (guard prevents infinite loop)
        if (!(led.data as { lit?: boolean }).lit) {
          setNodes(nds => nds.map(n => n.id === led.id ? { ...n, data: { ...n.data, lit: true } } : n))
        }
      } else if (!explodedRef.current) {
        // reversed — EXPLODE
        explodedRef.current = true
        triggerExplosion()
      }
    }
  }, [edges, nodes, setNodes])

  function triggerExplosion() {
    const board = boardRef.current
    if (!board) return

    // shake
    const tl = gsap.timeline()
    tl.to(board, { x: -12, duration: 0.04, ease: 'none' })
      .to(board, { x: 16,  duration: 0.04, ease: 'none' })
      .to(board, { x: -20, duration: 0.05, ease: 'none' })
      .to(board, { x: 14,  duration: 0.04, ease: 'none' })
      .to(board, { x: -10, duration: 0.05, ease: 'none' })
      .to(board, { x: 8,   duration: 0.04, ease: 'none' })
      .to(board, { x: 0,   duration: 0.06, ease: 'none' })
      .to(board, { y: -8,  duration: 0.04, ease: 'none' }, 0.02)
      .to(board, { y: 10,  duration: 0.05, ease: 'none' }, 0.06)
      .to(board, { y: 0,   duration: 0.08, ease: 'none' }, 0.11)

    // fade board out as ascii takes over
    gsap.to(board, { opacity: 0, duration: 1.8, delay: 0.2, ease: 'power1.in' })

    setTimeout(() => setExploded(true), 150)
  }

  const onConnect = useCallback((connection: Connection) => {
    setEdges(eds => addEdge({ ...connection, type: 'flow' }, eds))
  }, [setEdges])

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    if (node.type !== 'project') return
    if (!(node.data as { powered?: boolean }).powered) return
    const study = caseStudies.find(s => s.projectId === node.id) ?? null
    setActiveStudy(study)
  }, [])

  const onInit = useCallback((instance: ReactFlowInstance) => {
    rfInstance.current = instance
    setTimeout(() => instance.fitView({ padding: 0.08, duration: 400 }), 100)
  }, [])

  const onNodeDragStart = useCallback((_: React.MouseEvent, node: Node) => {
    setEdges(eds => eds.map(e => ({
      ...e,
      data: { ...(e.data ?? {}), lit: e.source === node.id || e.target === node.id },
    })))
  }, [setEdges])

  const onNodeDragStop = useCallback(() => {
    setEdges(eds => eds.map(e => ({ ...e, data: { ...(e.data ?? {}), lit: false } })))
  }, [setEdges])

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault()
      rfInstance.current?.fitView({ padding: 0.08, duration: 300 })
    }
  }, [])

  const handleZoomIn  = useCallback(() => rfInstance.current?.zoomIn({ duration: 200 }), [])
  const handleZoomOut = useCallback(() => rfInstance.current?.zoomOut({ duration: 200 }), [])
  const handleFit     = useCallback(() => rfInstance.current?.fitView({ padding: 0.08, duration: 300 }), [])

  // drag-from-dock drop handlers
  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const type = e.dataTransfer.getData('application/reactflow-type')
    if (!type || !rfInstance.current) return
    const position = rfInstance.current.screenToFlowPosition({ x: e.clientX, y: e.clientY })
    const newNode: Node = {
      id:   `${type}-${Date.now()}`,
      type,
      position,
      data: {},
    }
    setNodes(nds => [...nds, newNode])
  }, [setNodes])

  return (
    <div
      ref={boardRef}
      style={{ position: 'fixed', inset: 0, background: '#030303' }}
      onKeyDown={onKeyDown}
      tabIndex={0}
    >
      <InteractiveDotBg />

      {/* header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 52, zIndex: 900 }}>
        <Header zoom={zoom} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} onFit={handleFit} />
      </div>

      {/* canvas */}
      <div
        style={{ position: 'absolute', top: 52, left: 0, right: 0, bottom: 0 }}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <ReactFlow
          style={{ background: 'transparent' }}
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onInit={onInit}
          onMove={(_, viewport) => setZoom(viewport.zoom)}
          onNodeDragStart={onNodeDragStart}
          onNodeDragStop={onNodeDragStop}
          onNodeClick={onNodeClick}
          minZoom={0.18}
          maxZoom={3.5}
          panOnScroll={false}
          zoomOnScroll={true}
          panOnDrag={true}
          proOptions={{ hideAttribution: true }}
        >
          <MiniMap
            position="bottom-right"
            style={{
              background: 'rgba(14,14,14,0.92)',
              border: '1px solid rgba(255,255,255,0.13)',
              borderRadius: 9,
              width: 186,
              height: 124,
            }}
            nodeColor={(node) =>
              node.type === 'about' ? 'rgba(192,132,252,0.28)' : 'rgba(255,255,255,0.1)'
            }
            nodeStrokeColor="rgba(255,255,255,0.22)"
            nodeStrokeWidth={1}
            maskColor="rgba(3,3,3,0.55)"
          />
        </ReactFlow>
      </div>

      {/* case study modal */}
      {activeStudy && (
        <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
      )}

      {/* toolbar */}
      <div
        style={{
          position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: 4, zIndex: 500,
          background: 'rgba(14,14,14,0.92)',
          border: '1px solid rgba(255,255,255,0.13)',
          borderRadius: 10, padding: '6px 12px',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
        }}
      >
        {['connect works → projects', 'click to open case study', 'scroll to zoom', 'space = fit'].map((tip, i, arr) => (
          <span key={tip} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#8a8a8a', padding: '0 5px' }}>
              {tip}
            </span>
            {i < arr.length - 1 && <span className="toolbar-sep" />}
          </span>
        ))}
      </div>

      {/* dock */}
      <Dock />

      {/* ── ASCII DISSOLVE ────────────────────────────────── */}
      {exploded && <AsciiDissolve onReady={() => {}} />}
    </div>
  )
}
