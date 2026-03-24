'use client'

import { useEffect, useCallback, useState, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { CaseStudy } from '@/lib/caseStudyData'

interface Props {
  study: CaseStudy
  onClose: () => void
}

export function CaseStudyModal({ study, onClose }: Props) {
  const [closing, setClosing] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [tocVisible, setTocVisible] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // build TOC from unique sectionLabels
  const tocItems = study.blocks
    .filter(b => b.sectionLabel)
    .reduce<string[]>((acc, b) => {
      if (!acc.includes(b.sectionLabel!)) acc.push(b.sectionLabel!)
      return acc
    }, [])

  const sectionId = (label: string) => `section-${label.toLowerCase()}`

  const handleClose = useCallback(() => {
    setClosing(true)
    setTimeout(onClose, 500)
  }, [onClose])

  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') handleClose()
  }, [handleClose])

  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onKey])

  // track active section via IntersectionObserver
  useEffect(() => {
    const container = scrollRef.current
    if (!container || tocItems.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id.replace('section-', '').toUpperCase())
          }
        }
      },
      { root: container, rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    tocItems.forEach(label => {
      const el = container.querySelector(`#${sectionId(label)}`)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [tocItems])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => setTocVisible(el.scrollTop > 120)
    el.addEventListener('scroll', onScroll)
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (label: string) => {
    const el = scrollRef.current?.querySelector(`#${sectionId(label)}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      ref={scrollRef}
      className={`fixed inset-0 z-[1000] overflow-y-auto ${closing ? 'modal-overlay-out' : 'modal-overlay-in'}`}
      style={{ background: 'rgba(3,3,3,0.82)', backdropFilter: 'blur(12px)' }}
      onClick={handleClose}
    >
      {/* close hint */}
      <div className="fixed top-5 right-6 font-mono text-[12px] text-[#777] pointer-events-none">
        ESC to close
      </div>

      {/* layout: toc + card */}
      <div className="flex items-start justify-center gap-8 mx-auto px-4 my-4 sm:my-10 lg:my-16 max-w-[1280px]">

        {/* TOC placeholder — always reserves space so modal never shifts */}
        {tocItems.length > 0 && (
          <div className="hidden xl:block w-[140px] shrink-0 sticky top-16 self-start pt-2">
            <AnimatePresence>
              {tocVisible && (
                <motion.div
                  className="flex flex-col gap-1"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.045 } },
                  }}
                  onClick={e => e.stopPropagation()}
                >
                  {/* Home button */}
                  <motion.button
                    onClick={e => { e.stopPropagation(); handleClose() }}
                    className="text-left font-mono text-[11px] tracking-wide uppercase px-3 py-1.5 mb-3 text-[#777] hover:text-[#ddd] transition-colors"
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 380, damping: 28 } },
                    }}
                  >
                    ← Home
                  </motion.button>

                  {tocItems.map(label => (
                    <motion.button
                      key={label}
                      onClick={e => { e.stopPropagation(); scrollToSection(label) }}
                      className={`text-left font-mono text-[11px] tracking-wide uppercase px-3 py-1.5 rounded-md border transition-colors ${
                        activeSection === label
                          ? 'text-white bg-white/[0.08] border-white/[0.1]'
                          : 'text-[#888] border-transparent hover:text-[#ccc] hover:bg-white/[0.04]'
                      }`}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 380, damping: 28 } },
                      }}
                    >
                      {label}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* modal panel */}
        <div
          className={`relative w-full max-w-[95vw] sm:max-w-[760px] md:max-w-[880px] lg:max-w-[1020px] rounded-xl sm:rounded-2xl border border-white/[0.07] bg-s1 px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12 ${closing ? 'modal-panel-out' : 'modal-panel-in'}`}
          onClick={e => e.stopPropagation()}
        >
          {/* header */}
          <div className="flex items-center justify-between mb-8 px-1">
            <div className="font-mono text-[13px] text-[#888]">{study.projectId.toUpperCase()}</div>
            <button
              onClick={handleClose}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-white/20 text-[#999] hover:text-[#ededed] hover:border-white/30 transition-colors text-[13px]"
            >
              ✕
            </button>
          </div>

          {/* hero */}
          <div className="flex flex-col gap-6 mb-14">
            {/* cover image */}
            {study.cover && (
              <div className="relative w-full rounded-xl overflow-hidden border border-white/[0.06]" style={{ aspectRatio: '16/9' }}>
                <Image src={study.cover} alt={study.title} fill className="object-cover" sizes="(max-width: 768px) 95vw, (max-width: 1200px) 80vw, 1360px" quality={95} />
              </div>
            )}

            {/* title + status */}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-[22px] sm:text-[28px] font-semibold leading-tight text-white tracking-[-0.4px]">
                {study.title}
              </h1>
              {study.status && (
                <span className="mt-2 flex-shrink-0 font-mono text-[11px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-md border border-white/15 text-[#bbb]">
                  {study.status}
                </span>
              )}
            </div>

            {/* meta row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {study.year && (
                <div className="flex items-center gap-2 font-mono text-[13px] text-[#aaa]">
                  <span>◷</span>{study.year}
                </div>
              )}
              {study.duration && (
                <div className="flex items-center gap-2 font-mono text-[13px] text-[#aaa]">
                  <span>⏱</span>{study.duration}
                </div>
              )}
              {study.role && (
                <div className="flex items-center gap-2 font-mono text-[13px] text-[#aaa]">
                  <span>◈</span>{study.role}
                </div>
              )}
            </div>

            {/* tags */}
            {study.tags && study.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {study.tags.map(tag => (
                  <span key={tag} className="font-mono text-[12px] text-[#aaa] bg-white/[0.06] border border-white/[0.11] px-3 py-1.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* divider */}
            <div className="w-full h-px bg-white/[0.06]" />
          </div>

          {/* blocks */}
          <div className="flex flex-col gap-12">
            {study.blocks.map((block, i) => {
              /* ── highlight callout ── */
              if (block.highlight) return (
                <div
                  key={i}
                  className="relative rounded-2xl border border-white/[0.08] overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)' }}
                >
                  <div className="px-8 py-8 flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-[7px] h-[7px] rounded-full bg-amber-400 flex-shrink-0" />
                      <span className="font-mono text-[11px] text-amber-400/80 tracking-[0.18em] uppercase">
                        Highlight
                      </span>
                    </div>
                    <p className="text-[18px] sm:text-[22px] font-semibold leading-[1.3] text-white tracking-[-0.3px]">
                      {block.heading}
                    </p>
                    {block.body && block.body !== block.heading && (
                      <p className="text-[13px] sm:text-[14px] leading-[1.8] text-[#999]">{block.body}</p>
                    )}
                  </div>
                  {block.media && (
                    <div className="relative mx-8 mb-8 rounded-xl overflow-hidden border border-white/[0.06]" style={{ background: '#0d0d0d', aspectRatio: '16/9' }}>
                      <Image src={block.media} alt={block.heading ?? ''} fill className="object-cover" sizes="(max-width: 768px) 95vw, (max-width: 1200px) 80vw, 1360px" quality={95} />
                    </div>
                  )}
                </div>
              )

              /* ── regular block ── */
              return (
                <div
                  key={i}
                  id={block.sectionLabel ? sectionId(block.sectionLabel) : undefined}
                  className="flex flex-col gap-5"
                >
                  {/* section label */}
                  {block.sectionLabel && (
                    <div className="flex items-center gap-2">
                      <div className="w-[6px] h-[6px] rounded-full bg-[#666] flex-shrink-0" />
                      <span className="font-mono text-[12px] text-[#aaa] tracking-widest uppercase">
                        {block.sectionLabel}
                      </span>
                    </div>
                  )}

                  {/* sub-label */}
                  {block.subLabel && (
                    <div className="font-mono text-[13px] text-[#888]">
                      {block.subLabel}
                    </div>
                  )}

                  {/* heading */}
                  {block.heading && (
                    <h2 className="text-[17px] sm:text-[20px] font-semibold leading-snug text-[#f0f0f0] tracking-[-0.2px]">
                      {block.heading}
                    </h2>
                  )}

                  {/* body */}
                  {block.body && (
                    <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#c0c0c0]">
                      {block.body}
                    </p>
                  )}

                  {/* media */}
                  {block.media && (
                    <div
                      className="relative w-full rounded-xl overflow-hidden border border-white/[0.06]"
                      style={{ background: '#111', aspectRatio: '16/9' }}
                    >
                      <Image
                        src={block.media}
                        alt={block.heading ?? ''}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 95vw, (max-width: 1200px) 80vw, 1360px"
                        quality={95}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* bottom spacer */}
          <div className="h-16" />
        </div>
      </div>
    </div>
  )
}
