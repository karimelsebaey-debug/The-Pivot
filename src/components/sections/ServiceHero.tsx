'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { HeroWork } from '@/components/sections/HeroWork'
import type { ServiceItem } from '@/lib/services-data'
import { renderInlineHeading } from '@/lib/inline-heading'

export function ServiceHero({ service }: { service: ServiceItem }) {
  const sectionRef = useRef<HTMLElement>(null)
  const heroWork   = service.heroWork ?? []
  const hasImage   = !heroWork.length && !!service.heroImage
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.sh-cat',   { autoAlpha: 0, y: 10, duration: 0.6 }, 0.2)
      .from('.sh-title', { yPercent: 110, autoAlpha: 0, duration: 1.0 }, 0.35)
      .from('.sh-desc',  { autoAlpha: 0, y: 20, duration: 0.8 }, 0.6)
      .from('.sh-cta',   { autoAlpha: 0, y: 16, duration: 0.6 }, 0.75)
  }, { scope: sectionRef })

  const mobileGradient = isMobile
    ? 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.65) 40%, rgba(0,0,0,0.2) 70%, transparent 100%)'
    : [
        'linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0) 70%)',
        'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 45%)',
      ].join(', ')

  const hasLongHeadline = !!service.heroHeadline

  const contentStyle: CSSProperties = isMobile
    ? { position: 'relative', zIndex: 2, maxWidth: '100%', padding: '0 clamp(20px, 5vw, 32px) clamp(40px, 6dvh, 64px)' }
    : { position: 'relative', zIndex: 2, maxWidth: hasLongHeadline ? 'clamp(320px, 58%, 820px)' : 'clamp(320px, 48%, 680px)' }

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: isMobile ? 'flex-end' : 'center',
        padding: isMobile ? 0 : `0 clamp(24px, 5vw, 80px)`,
        backgroundColor: heroWork.length ? '#0A211F' : service.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {heroWork.length > 0 && <HeroWork items={heroWork} isMobile={isMobile} />}

      {hasImage && (
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src={isMobile && service.mobileHeroImage ? service.mobileHeroImage : service.heroImage}
            alt=""
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: isMobile ? 'center' : 'center right',
              zIndex: 0,
            }}
          />
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              background: mobileGradient,
              zIndex: 1,
            }}
          />
        </div>
      )}

      <div style={contentStyle}>
        <div className="sh-cat" style={{ marginBottom: '1.5rem' }}>
          <Link
            href={`/capabilities/${service.categorySlug}`}
            style={{
              display: 'inline-flex', alignItems: 'center',
              padding: '4px 12px', borderRadius: 999,
              border: '1px solid rgba(185,138,85,0.55)',
              color: '#A8885A',
              fontFamily: 'var(--font-body)',
              fontSize: '0.68rem', fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            {service.category}
          </Link>
        </div>

        <div style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
          <h1
            className="sh-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: hasLongHeadline ? 'clamp(2.25rem, 4.4vw, 4.5rem)' : 'clamp(3rem, 7vw, 8rem)',
              lineHeight: hasLongHeadline ? 1.05 : 0.95,
              letterSpacing: '-0.03em',
              color: '#F2F4E7',
              paddingBottom: '0.15em',
            }}
          >
            {service.heroHeadline ? renderInlineHeading(service.heroHeadline) : service.title}
          </h1>
        </div>

        <p
          className="sh-desc text-lg leading-relaxed"
          style={{ color: '#F2F4E7', opacity: 0.75, maxWidth: '42ch', marginBottom: '48px' }}
        >
          {service.longDescription}
        </p>

        <div className="sh-cta">
          <Link
            href="/contact"
            className="btn-gold"
            style={{
              display: isMobile ? 'block' : 'inline-block',
              width: isMobile ? '100%' : 'auto',
              textAlign: 'center',
              padding: isMobile ? '12px 20px' : '10px 16px',
              fontSize: '0.9rem',
              fontWeight: 500,
            }}
          >
            <span className="btn-gold-text">Start a Project</span>
            <span className="btn-gold-hover" aria-hidden="true">Start a Project</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
