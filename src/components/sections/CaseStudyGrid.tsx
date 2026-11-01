'use client'

import { useRef } from 'react'
import { WorkMedia, useProjectViewer } from '@/components/work/ProjectViewer'
import type { CaseStudy } from '@/lib/work-data'

export type { CaseStudy }

export function CaseStudyGrid({ items }: { items: CaseStudy[] }) {
  const { open } = useProjectViewer()
  const badgeRef = useRef<HTMLDivElement>(null)

  // "View +" badge follows the mouse while it moves over a card (fine pointers only)
  const moveBadge = (e: React.MouseEvent) => {
    const el = badgeRef.current
    if (!el) return
    el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
  }
  const showBadge = (e: React.MouseEvent) => {
    moveBadge(e)
    if (badgeRef.current) badgeRef.current.style.opacity = '1'
  }
  const hideBadge = () => {
    if (badgeRef.current) badgeRef.current.style.opacity = '0'
  }

  return (
    <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
      {items.map((study) => (
        <button
          key={study.slug}
          type="button"
          onClick={(e) => {
            hideBadge()
            open(study.slug, e.currentTarget)
          }}
          onMouseEnter={showBadge}
          onMouseMove={moveBadge}
          onMouseLeave={hideBadge}
          aria-label={`${study.title}, ${study.serviceType}. Concept project. Open details`}
          className="work-card group relative aspect-[4/3] w-full select-none overflow-hidden text-left md:aspect-square"
        >
          <WorkMedia item={study.main} decorative width={500} className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75" />
          <WorkMedia item={study.main} decorative width={1200} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0) 70%)' }}
          />

          <div className="absolute" style={{ bottom: 24, left: 24, right: 24 }}>
            <p className="eyebrow" style={{ color: 'var(--color-accent)' }}>Concept Project</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', color: '#F2F4E7', lineHeight: 1.1, marginTop: 6 }}>
              {study.title} <span aria-hidden style={{ color: 'var(--color-accent)' }}>+</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(242,244,231,0.85)', marginTop: 4 }}>
              {study.serviceType}
            </p>
          </div>
        </button>
      ))}

      {/* Mouse-following badge — fixed so it tracks clientX/Y directly */}
      <div
        ref={badgeRef}
        aria-hidden
        className="work-card-badge pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full text-xs font-medium text-white backdrop-blur-sm"
        style={{
          width: 72,
          height: 72,
          backgroundColor: 'rgba(10,33,31,0.55)',
          opacity: 0,
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      >
        View +
      </div>
    </div>
  )
}
