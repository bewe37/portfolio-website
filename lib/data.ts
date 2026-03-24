import { Node, Edge } from '@xyflow/react'

// ── NODE TYPES ────────────────────────────────────────────
export type NodeType = 'about' | 'works' | 'project' | 'skills' | 'contact'

export interface ProjectData extends Record<string, unknown> {
  nodeId:    string
  id:        string
  title:     string
  desc:      string
  status:    string
  statusCls: 'done' | 'prog' | 'todo'
  img:       string
  role:      string
  animDelay: number
  theme?:    'amd' | 'safe'
  powered?:  boolean
}

export interface SkillEntry {
  name: string
  pct:  number
}

// ── INITIAL NODES ─────────────────────────────────────────
export const initialNodes: Node[] = [
  {
    id: 'about',
    type: 'about',
    position: { x: 60, y: 270 },
    data: { animDelay: 300 },
    style: { width: 258 },
  },
  {
    id: 'works',
    type: 'works',
    position: { x: 390, y: 290 },
    data: { animDelay: 420 },
    style: { width: 278 },
  },
  {
    id: 'p1',
    type: 'project',
    position: { x: 760, y: 40 },
    data: {
      nodeId: 'p1', id: 'PRJ-01', title: 'Designing a Smarter AMD Overlay',
      desc: 'Transforming scattered performance tools into a unified control hub.',
      status: 'SHIPPED', statusCls: 'done',
      img: '/images/AMDThumbnailTop.jpg',
      role: 'Product Designer', animDelay: 540, theme: 'amd',
    } as ProjectData,
    style: { width: 300 },
  },
  {
    id: 'p2',
    type: 'project',
    position: { x: 1110, y: 40 },
    data: {
      nodeId: 'p2', id: 'PRJ-02', title: 'AMD Software Design System',
      desc: 'Standardizing components, tokens, and patterns across the platform.',
      status: 'SHIPPED', statusCls: 'done',
      img: '/images/AMDThumbnailDS.jpg',
      role: 'Design System Designer', animDelay: 630, theme: 'amd',
    } as ProjectData,
    style: { width: 300 },
  },
  {
    id: 'p3',
    type: 'project',
    position: { x: 760, y: 490 },
    data: {
      nodeId: 'p3', id: 'PRJ-03', title: 'Smart Annotations for FME Form',
      desc: 'Bringing clarity to complex data workflows through contextual notes.',
      status: 'SHIPPED', statusCls: 'done',
      img: '/images/SafeThumbnail.png',
      role: 'Product Designer', animDelay: 720, theme: 'safe',
    } as ProjectData,
    style: { width: 300 },
  },
  {
    id: 'p4',
    type: 'project',
    position: { x: 1110, y: 490 },
    data: {
      nodeId: 'p4', id: 'PRJ-04', title: 'FME Form Design System',
      desc: 'Improved designer workflow with a structured component system.',
      status: 'SHIPPED', statusCls: 'done',
      img: '/images/SafeDSThumbnail.jpg',
      role: 'Design System Designer', animDelay: 810, theme: 'safe',
    } as ProjectData,
    style: { width: 300 },
  },
  {
    id: 'skills',
    type: 'skills',
    position: { x: 1480, y: 100 },
    data: { animDelay: 900 },
    style: { width: 258 },
  },
  {
    id: 'contact',
    type: 'contact',
    position: { x: 1480, y: 510 },
    data: { animDelay: 990 },
    style: { width: 258 },
  },
]

// ── INITIAL EDGES ─────────────────────────────────────────
// works→project edges are intentionally absent — user must connect them to unlock
export const initialEdges: Edge[] = [
  { id: 'e-about-works', source: 'about',  target: 'works',   type: 'flow' },
  { id: 'e-p1-skills',   source: 'p1',     target: 'skills',  type: 'flow' },
  { id: 'e-p2-skills',   source: 'p2',     target: 'skills',  type: 'flow' },
  { id: 'e-p3-contact',  source: 'p3',     target: 'contact', type: 'flow' },
  { id: 'e-p4-contact',  source: 'p4',     target: 'contact', type: 'flow' },
]

// ── SKILLS ────────────────────────────────────────────────
export const SKILLS: SkillEntry[] = [
  { name: 'TypeScript',    pct: 93 },
  { name: 'React / Next',  pct: 89 },
  { name: 'WebGL / GLSL',  pct: 76 },
  { name: 'Rust',          pct: 63 },
  { name: 'Figma',         pct: 96 },
  { name: 'Three.js',      pct: 71 },
]
