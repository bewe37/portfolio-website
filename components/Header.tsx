'use client'

interface HeaderProps {
  zoom:       number
  onZoomIn:  () => void
  onZoomOut: () => void
  onFit:     () => void
}

export function Header({ zoom, onZoomIn, onZoomOut, onFit }: HeaderProps) {
  return (
    <header
      className="flex items-center justify-between px-[18px]"
      style={{
        height: 52,
        background: 'rgba(3,3,3,0.82)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* left */}
      <div className="flex items-center gap-[10px]">
        <div className="flex items-center gap-[8px] font-mono text-[11px] font-medium text-muted">
          <span>Georgius Bryan</span><span>/</span>
          <span className="text-fg font-semibold">Portfolio Board</span>
        </div>
      </div>

      {/* right */}
      <div className="flex items-center gap-[8px]">
        <span className="font-mono text-[10px] text-dim min-w-[34px] text-right">
          {Math.round(zoom * 100)}%
        </span>
        <button className="ibt" onClick={onZoomOut} title="Zoom out">−</button>
        <button className="ibt" onClick={onZoomIn}  title="Zoom in">+</button>
        <button className="ibt" onClick={onFit}     title="Fit (Space)">⊡</button>
        <div className="w-px h-[18px] bg-[rgba(255,255,255,0.13)]" />
        <a
          className="hdr-btn"
          href="https://www.linkedin.com/in/gbryanw/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <button
          className="hdr-btn"
          style={{ background: '#ededed', color: '#030303', borderColor: 'transparent', boxShadow: 'none' }}
        >
          Resume
        </button>
      </div>
    </header>
  )
}
