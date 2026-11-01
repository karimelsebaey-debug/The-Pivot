'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { WorkMedia, useProjectViewer } from '@/components/work/ProjectViewer'
import { getCaseStudy, type MediaItem } from '@/lib/work-data'
import { useReveal } from '@/lib/use-reveal'

type Group = {
  number: string
  title: string
  description: string
  deliverables: string[]
  service: { label: string; href: string }
  example: { slug: string; media: MediaItem }
}

const GROUPS: Group[] = [
  {
    number: '01',
    title: 'Brand & Design',
    description: 'Brand identities, visual systems and campaign design.',
    deliverables: ['Logo & identity', 'Visual system & guidelines', 'Packaging & merchandise', 'Campaign & social design'],
    service: { label: 'Branding services', href: '/services/branding-services' },
    example: { slug: 'illustration-design', media: getCaseStudy('illustration-design')!.main },
  },
  {
    number: '02',
    title: 'Websites & Digital Products',
    description: 'Websites, landing pages, apps and dashboards.',
    deliverables: ['Websites & landing pages', 'App UI/UX', 'Dashboards & product design', 'Design systems'],
    service: { label: 'Web design & development', href: '/services/web-design' },
    example: { slug: 'website', media: getCaseStudy('website')!.main },
  },
  {
    number: '03',
    title: 'Film, Motion & UGC',
    description: 'Product films, motion graphics and UGC ads.',
    deliverables: ['Product films', 'Motion graphics', 'UGC-style ads', 'Social video formats'],
    service: { label: 'Video production', href: '/services/video-production' },
    example: {
      slug: 'fast-food',
      media: { url: '/videos/loop/fast-food-2.mp4', type: 'video', poster: '/images/posters/fast-food-2.jpg', alt: 'Crisp & Co Chicken product film' },
    },
  },
]

const MORE = [
  { label: 'Motion Design', href: '/services/motion-design' },
  { label: 'AI-Powered Creative', href: '/services/ai-powered-creative' },
  { label: 'Social Media Creative', href: '/services/social-media-creative' },
  { label: 'Presentation Design', href: '/services/presentation-design' },
  { label: 'Copywriting', href: '/services/copywriting' },
  { label: 'Email Creation', href: '/services/email-creation' },
  { label: 'Automation', href: '/services/automation' },
]

export function HomeServices() {
  const ref = useRef<HTMLElement>(null)
  const { open } = useProjectViewer()
  useReveal(ref)

  return (
    <section ref={ref} id="services" className="home-section home-services on-light" aria-labelledby="services-title">
      <div className="home-container">
        <header className="home-section-head">
          <p className="eyebrow reveal" style={{ color: 'var(--color-ink-soft)' }}>Services & expertise</p>
          <h2 id="services-title" className="home-h2 reveal">
            What we can create <em>for you.</em>
          </h2>
          <p className="home-lede reveal">
            Design, digital experiences and motion.
            <br />
            Creative expertise shaped around your project.
          </p>
        </header>

        <ol className="services-grid">
          {GROUPS.map((g) => {
            const study = getCaseStudy(g.example.slug)!
            return (
              <li key={g.number} className="service-card reveal">
                <button
                  type="button"
                  className="service-card-media"
                  onClick={(e) => open(g.example.slug, e.currentTarget)}
                  aria-label={`Example: ${study.title}, concept project. Open details`}
                >
                  <WorkMedia item={g.example.media} decorative width={900} className="absolute inset-0 h-full w-full object-cover" />
                  <span className="service-card-tag">
                    <span className="eyebrow">Concept Project</span>
                    <span className="service-card-tag-title">{study.title}</span>
                  </span>
                </button>

                <div className="service-card-body">
                  <p className="eyebrow" style={{ color: 'var(--color-ink-soft)' }}>{g.number}</p>
                  <h3 className="service-card-title">{g.title}</h3>
                  <p className="service-card-desc">{g.description}</p>
                  <ul className="service-card-list" aria-label={`${g.title} deliverables`}>
                    {g.deliverables.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                  <div className="service-card-links">
                    <Link href={g.service.href} className="text-link">
                      {g.service.label} <span aria-hidden>→</span>
                    </Link>
                    <button type="button" className="text-link text-link-muted" onClick={(e) => open(g.example.slug, e.currentTarget)}>
                      View example: {study.title}
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="services-more reveal">
          <div>
            <p className="eyebrow" style={{ color: 'var(--color-ink-soft)' }}>More capabilities</p>
            <ul className="services-more-list">
              {MORE.map((m) => (
                <li key={m.href}><Link href={m.href}>{m.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="services-consulting">
            <p className="eyebrow" style={{ color: 'var(--color-ink-soft)' }}>Consulting · separate practice</p>
            <p>Finance, business strategy and debt recovery advisory, offered separately from our creative services.</p>
            <Link href="/capabilities/consultant" className="text-link">
              Explore consulting <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
