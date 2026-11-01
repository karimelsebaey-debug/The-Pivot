'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLenis } from '@/lib/lenis'
import { getCaseStudy, thumb, type CaseStudy, type MediaItem } from '@/lib/work-data'

// ─── Media ────────────────────────────────────────────────────────────────────

/**
 * Image or video tile. Videos only play while on screen (and never under
 * reduced motion), so a project with several clips never runs them all at once.
 */
export function WorkMedia({
  item,
  className,
  width = 1600,
  eager = false,
  playWhenVisible = true,
  decorative = false,
}: {
  item: MediaItem
  className?: string
  width?: number
  eager?: boolean
  playWhenVisible?: boolean
  decorative?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const video = videoRef.current
    if (!video || !playWhenVisible || reduceMotion) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => {
      io.disconnect()
      video.pause()
    }
  }, [playWhenVisible, reduceMotion])

  if (item.type === 'video') {
    return (
      <video
        ref={videoRef}
        src={item.url}
        poster={item.poster}
        className={className}
        muted
        loop
        playsInline
        preload="none"
        aria-label={decorative ? undefined : item.alt}
        aria-hidden={decorative || undefined}
        controls={!!reduceMotion && !decorative}
      />
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Cloudinary handles resizing via `thumb()`
    <img
      src={thumb(item.url, width)}
      alt={decorative ? '' : item.alt ?? ''}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

// ─── Viewer context ───────────────────────────────────────────────────────────

type ViewerCtx = { open: (slug: string, trigger?: HTMLElement | null) => void }
const ProjectViewerContext = createContext<ViewerCtx | null>(null)

export function useProjectViewer(): ViewerCtx {
  const ctx = useContext(ProjectViewerContext)
  if (!ctx) throw new Error('useProjectViewer must be used inside <ProjectViewerProvider>')
  return ctx
}

/**
 * Holds the "which project is open" state and renders the existing project
 * viewer (media, name, tags, Close). Any card on the page can open it.
 * Supports `?project=<slug>` deep links so a project can be linked directly.
 */
export function ProjectViewerProvider({ children, deepLink = false }: { children: React.ReactNode; deepLink?: boolean }) {
  const [active, setActive] = useState<CaseStudy | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const open = useCallback((slug: string, trigger?: HTMLElement | null) => {
    const study = getCaseStudy(slug)
    if (!study) return
    triggerRef.current = trigger ?? (document.activeElement as HTMLElement | null)
    setActive(study)
  }, [])

  const close = useCallback(() => {
    setActive(null)
    if (deepLink) {
      const url = new URL(window.location.href)
      if (url.searchParams.has('project')) {
        url.searchParams.delete('project')
        window.history.replaceState(null, '', url.toString())
      }
    }
  }, [deepLink])

  useEffect(() => {
    if (!deepLink) return
    const slug = new URLSearchParams(window.location.search).get('project')
    const study = slug ? getCaseStudy(slug) : undefined
    // Deferred so the page underneath has painted before the viewer opens.
    if (study) {
      const t = setTimeout(() => setActive(study), 0)
      return () => clearTimeout(t)
    }
  }, [deepLink])

  return (
    <ProjectViewerContext.Provider value={{ open }}>
      {children}
      <AnimatePresence
        onExitComplete={() => {
          // Return focus to the card that opened the viewer.
          triggerRef.current?.focus({ preventScroll: true })
          triggerRef.current = null
        }}
      >
        {active && <ProjectModal key={active.slug} study={active} onClose={close} />}
      </AnimatePresence>
    </ProjectViewerContext.Provider>
  )
}

// ─── Modal ────────────────────────────────────────────────────────────────────

type ModalZone = 'close' | 'media' | 'ui'

// Native scrollbars aren't real DOM nodes — detect them by checking whether the
// cursor sits inside the scrollbar-thickness band of a scrollable ancestor.
function isOverScrollbar(e: React.MouseEvent): boolean {
  let node = e.target as HTMLElement | null
  while (node) {
    const scrollbarW = node.offsetWidth - node.clientWidth
    const scrollbarH = node.offsetHeight - node.clientHeight
    if (scrollbarW > 0 || scrollbarH > 0) {
      const rect = node.getBoundingClientRect()
      const onVerticalTrack = scrollbarW > 0 && e.clientX >= rect.right - scrollbarW
      const onHorizontalTrack = scrollbarH > 0 && e.clientY >= rect.bottom - scrollbarH
      if (onVerticalTrack || onHorizontalTrack) return true
    }
    node = node.parentElement
  }
  return false
}

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'

function ProjectModal({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const [zone, setZone] = useState<ModalZone>('ui')
  const [finePointer] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const lenis = useLenis()
  const titleId = `project-${study.slug}-title`

  // Pause page scroll, focus the dialog, wire Escape + a simple focus trap.
  useEffect(() => {
    lenis?.stop()
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = prevOverflow
      lenis?.start()
    }
  }, [lenis, onClose])

  const handleMove = (e: React.MouseEvent) => {
    if (!finePointer) return
    const el = badgeRef.current
    if (el) el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
    const target = e.target as Element
    if (target.closest('[data-media]') && !isOverScrollbar(e)) setZone('media')
    else if (target.closest('[data-ui]') || isOverScrollbar(e)) setZone('ui')
    else setZone('close')
  }

  // Clicking the backdrop (outside media and text) closes, as before.
  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as Element
    if (target.closest('[data-media]') || target.closest('[data-ui]')) return
    onClose()
  }

  const showBadge = finePointer && zone === 'close'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setZone('ui')}
      onClick={handleClick}
      className="project-modal fixed inset-0 z-[100] overflow-y-auto overscroll-contain"
      style={{ backgroundColor: 'var(--color-ink)', cursor: showBadge ? 'none' : 'auto' }}
    >
      {/* Blurred glass backdrop, tinted by the project's own imagery */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: `url(${thumb(study.main.url, 480)})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(70px) saturate(1.3)',
          transform: 'scale(1.2)',
          opacity: 0.5,
        }}
      />
      <div aria-hidden className="pointer-events-none fixed inset-0" style={{ backgroundColor: 'rgba(10,33,31,0.62)' }} />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        data-ui
        className="project-modal-close fixed right-4 top-4 z-30 flex items-center gap-2 rounded-full md:right-8 md:top-6"
      >
        <span>Close</span>
        <X size={16} aria-hidden />
      </button>

      <div className="project-modal-inner relative z-10 flex min-h-full flex-col justify-center">
        {/* Gallery — order kept exactly as in the data */}
        <div className="project-modal-wrap" style={{ maxWidth: 1800 }}>
          {study.galleryLayout ? (
            <div className="flex items-start gap-3 overflow-x-auto" style={{ paddingBottom: 8 }}>
              {study.galleryLayout.map((column, colIdx) => (
                <div key={colIdx} className="flex shrink-0 flex-col gap-3" style={{ width: 320 }}>
                  {column.map((itemIdx) => (
                    <div
                      key={itemIdx}
                      data-media
                      className="relative w-full overflow-hidden rounded-lg"
                      style={{ backgroundColor: 'rgba(255,255,255,0.04)', aspectRatio: study.galleryAspects?.[itemIdx] ?? '3/2' }}
                    >
                      <WorkMedia item={study.gallery[itemIdx]} className="absolute inset-0 h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <ul
              aria-label={`${study.title} media`}
              className="project-modal-gallery flex list-none flex-col gap-3 md:flex-row md:items-end md:overflow-x-auto"
            >
              {study.gallery.map((item, i) => (
                <li
                  key={i}
                  data-media
                  className="relative w-full overflow-hidden rounded-lg md:h-[min(300px,38vh)] md:w-auto md:shrink-0"
                  style={{ backgroundColor: 'rgba(255,255,255,0.04)', aspectRatio: study.galleryAspects?.[i] ?? '3/2' }}
                >
                  <WorkMedia item={item} className="absolute inset-0 h-full w-full object-cover" width={1400} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Details */}
        <div data-ui className="project-modal-wrap" style={{ maxWidth: 1400, cursor: 'auto' }}>
          <p className="eyebrow" style={{ color: 'var(--color-accent)' }}>Concept Project · {study.serviceType}</p>
          <h2
            id={titleId}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.4vw, 3.25rem)',
              lineHeight: 1.05,
              color: '#F2F4E7',
              letterSpacing: '-0.02em',
              margin: '0.5rem 0 1.5rem',
            }}
          >
            {study.title}
          </h2>

          <dl className="grid gap-6 md:grid-cols-3 md:gap-10">
            <div>
              <dt className="project-modal-term">Concept brief</dt>
              <dd className="project-modal-copy">{study.brief}</dd>
            </div>
            <div>
              <dt className="project-modal-term">Creative direction</dt>
              <dd className="project-modal-copy">{study.direction}</dd>
            </div>
            <div>
              <dt className="project-modal-term">Deliverables</dt>
              <dd>
                <ul className="project-modal-copy list-none">
                  {study.deliverables.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden style={{ color: 'var(--color-accent)' }}>—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3" style={{ marginTop: 28 }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(242,244,231,0.72)' }}>
              {study.tags}
            </p>
            <Link href={study.serviceHref} className="project-modal-link">
              Explore the service <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Cursor badge — desktop pointers only, a visual cue for the backdrop click */}
      {finePointer && (
        <div
          ref={badgeRef}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[110] flex items-center justify-center rounded-full text-xs font-medium"
          style={{
            width: 72,
            height: 72,
            backgroundColor: '#F2F4E7',
            color: '#0A211F',
            opacity: showBadge ? 1 : 0,
            transition: 'opacity 0.2s ease',
            willChange: 'transform',
          }}
        >
          Close
        </div>
      )}
    </motion.div>
  )
}

