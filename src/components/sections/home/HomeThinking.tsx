'use client'

import { useRef } from 'react'
import { WorkMedia, useProjectViewer } from '@/components/work/ProjectViewer'
import { getCaseStudy, thumb, type MediaItem } from '@/lib/work-data'
import { useReveal } from '@/lib/use-reveal'

const crisp = getCaseStudy('fast-food')!
const billbrain = getCaseStudy('illustration-design')!
const luminaire = getCaseStudy('jewelry-brand')!

const CRISP_FILM: MediaItem = { url: '/videos/loop/fast-food-2.mp4', type: 'video', poster: '/images/posters/fast-food-2.jpg', alt: 'Crisp & Co product film' }
const BRACELET = luminaire.gallery[2] // diamond bracelet on black

type Point = {
  title: string
  body: string
  slug: string
  caption: string
}

const POINTS: Point[] = [
  {
    title: 'Clear creative direction',
    body: 'One idea leads every visual decision and how it gets made.',
    slug: crisp.slug,
    caption: 'One food-styling direction carried across a product film and stills.',
  },
  {
    title: 'Consistent visual thinking',
    body: 'Colour, type and style stay consistent within a concept and across the pieces it includes.',
    slug: billbrain.slug,
    caption: 'The same palette and line style, from app screens to the merchandise box.',
  },
  {
    title: 'Craft in the details',
    body: 'Care for composition, light, materials, motion, interfaces and the small things.',
    slug: luminaire.slug,
    caption: 'Light on metal and stone, held up close.',
  },
]

function Visual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="thinking-visual thinking-visual-crisp">
        <div className="thinking-tile thinking-tile-main"><WorkMedia item={CRISP_FILM} decorative className="absolute inset-0 h-full w-full object-cover" /></div>
        <div className="thinking-tile"><WorkMedia item={crisp.gallery[0]} decorative width={500} className="absolute inset-0 h-full w-full object-cover" /></div>
        <div className="thinking-tile"><WorkMedia item={crisp.gallery[2]} decorative width={500} className="absolute inset-0 h-full w-full object-cover" /></div>
      </div>
    )
  }
  if (index === 1) {
    return (
      <div className="thinking-visual thinking-visual-pair">
        <div className="thinking-tile">
          <WorkMedia item={billbrain.gallery[5]} decorative width={700} className="absolute inset-0 h-full w-full object-cover" />
          <span className="thinking-chip">App</span>
        </div>
        <div className="thinking-tile">
          <WorkMedia item={billbrain.main} decorative width={700} className="absolute inset-0 h-full w-full object-cover" />
          <span className="thinking-chip">Merchandise</span>
        </div>
      </div>
    )
  }
  return (
    <div className="thinking-visual thinking-visual-detail">
      <div className="thinking-tile thinking-tile-main">
        <WorkMedia item={BRACELET} decorative width={1000} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      {/* Detail loupe: the same frame, cropped and enlarged */}
      <div
        className="thinking-loupe"
        aria-hidden
        style={{ backgroundImage: `url(${thumb(BRACELET.url, 1400)})` }}
      >
        <span className="thinking-chip">Detail</span>
      </div>
    </div>
  )
}

export function HomeThinking() {
  const ref = useRef<HTMLElement>(null)
  const { open } = useProjectViewer()
  useReveal(ref)

  return (
    <section ref={ref} className="home-section home-thinking" aria-labelledby="thinking-title">
      <div className="home-container">
        <header className="home-section-head">
          <p className="eyebrow reveal" style={{ color: 'var(--color-accent)' }}>Why THE PIVOT</p>
          <h2 id="thinking-title" className="home-h2 reveal" style={{ color: '#F2F4E7' }}>
            The thinking <em>behind the work.</em>
          </h2>
        </header>

        <ol className="thinking-grid">
          {POINTS.map((p, i) => {
            const study = getCaseStudy(p.slug)!
            return (
              <li key={p.title} className="thinking-item reveal">
                <button
                  type="button"
                  className="thinking-media"
                  onClick={(e) => open(p.slug, e.currentTarget)}
                  aria-label={`${study.title}, concept project. Open details`}
                >
                  <Visual index={i} />
                </button>
                <p className="thinking-caption">
                  <span className="eyebrow" style={{ color: 'var(--color-accent)' }}>Concept Project · {study.title}</span>
                  <span>{p.caption}</span>
                </p>
                <p className="eyebrow thinking-num">0{i + 1}</p>
                <h3 className="thinking-title">{p.title}</h3>
                <p className="thinking-body">{p.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
