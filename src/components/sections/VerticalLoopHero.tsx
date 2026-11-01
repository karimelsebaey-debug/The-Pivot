'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { PillCTA } from '@/components/ui/PillCTA'
import { WorkMedia, useProjectViewer } from '@/components/work/ProjectViewer'
import { HERO_CARDS } from '@/lib/work-data'

type HeroCard = (typeof HERO_CARDS)[number]

// Desktop columns alternate tall and shorter cards by slot, so the rhythm
// stays varied without two squares stacking.
const HEIGHTS = [300, 220, 260, 200]

function splitCols(cards: HeroCard[], n: number): HeroCard[][] {
  const cols: HeroCard[][] = Array.from({ length: n }, () => [])
  cards.forEach((c, i) => cols[i % n].push(c))
  return cols
}

const COLS = splitCols(HERO_CARDS, 3)
const COL_SPEED = [70, 85, 64] // seconds per loop — slow enough to read every card
const EAGER_IDS = new Set(COLS.map((col) => col[0]?.id))

function CardBody({ card }: { card: HeroCard }) {
  return (
    <>
      <WorkMedia item={card.media} decorative eager={EAGER_IDS.has(card.id)} width={640} className="absolute inset-0 h-full w-full object-cover" />
      <span aria-hidden className="work-hero-card-scrim" />
      <span className="work-hero-card-meta">
        <span className="work-hero-card-title">{card.title}</span>
        <span className="work-hero-card-type">{card.serviceType}</span>
      </span>
    </>
  )
}

function DesktopColumn({ cards, index }: { cards: HeroCard[]; index: number }) {
  const { open } = useProjectViewer()
  return (
    <div className="work-hero-col" data-dir={index % 2 ? 'down' : 'up'}>
      <ul className="work-hero-track" style={{ animationDuration: `${COL_SPEED[index]}s` }}>
        {[0, 1].map((copy) =>
          cards.map((card, i) => (
            <li key={`${copy}-${card.id}`} aria-hidden={copy === 1 || undefined} style={{ height: HEIGHTS[(i + index) % HEIGHTS.length] }}>
              <button
                type="button"
                tabIndex={copy === 1 ? -1 : undefined}
                className="work-hero-card"
                aria-label={`${card.title}, ${card.serviceType}. Concept project. Open details`}
                onClick={(e) => open(card.slug, e.currentTarget)}
              >
                <CardBody card={card} />
              </button>
            </li>
          )),
        )}
      </ul>
    </div>
  )
}

/**
 * Homepage opening: copy on the left, concept work on the right. Every card
 * opens the same project viewer as /selected-work. No pinning, normal scroll.
 */
export function VerticalLoopHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { open } = useProjectViewer()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.work-hero-line', { yPercent: 105, duration: 1.05, stagger: 0.1 })
        .from('.work-hero-reveal', { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, '-=0.6')
        .from('.work-hero-media', { opacity: 0, duration: 1.1, ease: 'power2.out' }, 0.1)
    })
    return () => mm.revert()
  }, { scope: sectionRef })

  return (
    <section id="work" ref={sectionRef} className="work-hero" aria-labelledby="work-hero-title">
      <div className="work-hero-copy">
        <p className="eyebrow work-hero-reveal" style={{ color: 'var(--color-accent)' }}>
          Built to last. Impossible to ignore.
        </p>

        <h1 id="work-hero-title" className="work-hero-title">
          <span className="block overflow-hidden" style={{ paddingBottom: '0.08em' }}>
            <span className="work-hero-line block">Where Ideas</span>
          </span>
          <span className="block overflow-hidden" style={{ paddingBottom: '0.12em' }}>
            <span className="work-hero-line block italic" style={{ color: 'var(--color-accent)' }}>Become Presence</span>
          </span>
        </h1>

        <p className="work-hero-desc work-hero-reveal">
          Brand systems, websites, apps, films and UGC for founders and modern brand teams.
        </p>

        <div className="work-hero-actions work-hero-reveal">
          <PillCTA href="/selected-work" label="View Selected Work" />
          <Link href="/contact" className="work-hero-secondary link-underline">
            Contact Us <span aria-hidden style={{ color: 'var(--color-accent)' }}>→</span>
          </Link>
        </div>

        <p className="work-hero-note work-hero-reveal">
          Everything shown is a concept project. Select any piece to see the brief.
        </p>
      </div>

      {/* Desktop: three slow columns. Pauses on hover/focus; static under reduced motion. */}
      <div className="work-hero-media work-hero-columns" role="group" aria-label="Concept projects">
        {COLS.map((cards, i) => (
          <DesktopColumn key={i} cards={cards} index={i} />
        ))}
      </div>

      {/* Mobile & tablet: swipeable rail, no auto-motion */}
      <ul className="work-hero-media work-hero-rail" aria-label="Concept projects">
        {HERO_CARDS.map((card) => (
          <li key={card.id}>
            <button
              type="button"
              className="work-hero-card"
              aria-label={`${card.title}, ${card.serviceType}. Concept project. Open details`}
              onClick={(e) => open(card.slug, e.currentTarget)}
            >
              <CardBody card={card} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
