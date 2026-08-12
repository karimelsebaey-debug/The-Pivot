'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import { PillCTA } from '@/components/ui/PillCTA'

const FOOTER_SERVICE_GROUPS = [
  {
    title: 'Creative design services',
    href: '/capabilities/creative-design',
    items: [
      { label: 'Ad Creative', href: '/services/ad-creative' },
      { label: 'Social Media Creative', href: '/services/social-media-creative' },
      { label: 'Presentation Design', href: '/services/presentation-design' },
      { label: 'Illustration Design', href: '/services/illustration-design' },
      { label: 'Branding Services', href: '/services/branding-services' },
      { label: 'Concept Creation', href: '/services/concept-creation' },
      { label: 'Packaging & Merchandise Design', href: '/services/packaging-merchandise-design' },
      { label: 'Campaign Strategy', href: '/services/campaign-strategy' },
    ],
  },
  {
    title: 'Specialized production services',
    href: '/capabilities/specialized-production',
    items: [
      { label: 'Motion Design', href: '/services/motion-design' },
      { label: 'Email Creation', href: '/services/email-creation' },
      { label: 'Web Design and Development', href: '/services/web-design' },
      { label: 'Copywriting', href: '/services/copywriting' },
      { label: 'Design Systems', href: '/services/design-systems' },
      { label: 'Product Design', href: '/services/product-design' },
      { label: 'Video Production', href: '/services/video-production' },
    ],
  },
  {
    title: 'AI services',
    href: '/capabilities/ai-services',
    items: [
      { label: 'AI-Powered Creative', href: '/services/ai-powered-creative' },
      { label: 'Automation', href: '/services/automation' },
    ],
    sub: {
      title: 'Consulting services',
      href: '/capabilities/consultant',
      items: [
        { label: 'Finance Expert', href: '/services/finance-expert' },
        { label: 'Business Strategist', href: '/services/business-strategist' },
        { label: 'Debt Recovery', href: '/services/debt-recovery' },
      ],
    },
  },
]

const FOOTER_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Capabilities', href: '/capabilities/specialized-production' },
  { label: 'Selected Work', href: '/selected-work' },
  { label: 'Perspectives', href: '/perspectives' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const headRef   = useRef<HTMLDivElement>(null)
  const ctaRef    = useRef<HTMLDivElement>(null)
  const barRef    = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!headRef.current || !ctaRef.current || !barRef.current) return
    const lines = headRef.current.querySelectorAll('.line-inner')

    gsap.from(lines, {
      scrollTrigger: {
        trigger: headRef.current,
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
      yPercent: 110,
      opacity: 0,
      stagger: 0.13,
      duration: 1.15,
      ease: 'power4.out',
    })

    gsap.from(ctaRef.current, {
      scrollTrigger: {
        trigger: ctaRef.current,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 22,
      duration: 0.9,
      ease: 'power3.out',
    })

    gsap.from(barRef.current, {
      scrollTrigger: {
        trigger: barRef.current,
        start: 'top 98%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 12,
      duration: 0.7,
      ease: 'power2.out',
    })

  }, { scope: footerRef })

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: 'var(--color-bg)',
        color: 'var(--color-ink)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(80px,12vh,140px) clamp(24px,5vw,88px) clamp(40px,5vh,56px)',
      }}
    >
      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

        <p
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.63rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--color-ink)',
            marginBottom: 'clamp(20px,3.5vh,44px)',
          }}
        >
          Ready to pivot?
        </p>

        <div ref={headRef} style={{ marginBottom: 'clamp(48px,7vh,80px)' }}>
          <div style={{ overflow: 'hidden', paddingBottom: '0.22em', marginBottom: '-0.22em' }}>
            <div
              className="line-inner"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.2rem,8vw,10.5rem)',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                color: 'var(--color-ink)',
              }}
            >
              Start your
            </div>
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: '0.28em', marginBottom: '-0.28em' }}>
            <div
              className="line-inner"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.2rem,8vw,10.5rem)',
                lineHeight: 1.0,
                letterSpacing: '-0.03em',
                fontStyle: 'italic',
                color: 'var(--color-ink)',
              }}
            >
              turning point.
            </div>
          </div>
        </div>

        <div ref={ctaRef} style={{ marginBottom: 'clamp(64px,10vh,120px)' }}>
          <PillCTA href="/contact" label="Get in Touch" />
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────────────── */}
      {/* ── Bottom bar — Superside style ── */}
      <div
        ref={barRef}
        style={{
          backgroundColor: 'var(--color-dark-bg)',
          margin: '0 calc(-1 * clamp(24px,5vw,88px)) calc(-1 * clamp(40px,5vh,56px))',
          padding: 'clamp(30px,4vw,44px) clamp(24px,5vw,88px) clamp(38px,5vw,54px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: 0,
          minHeight: 320,
        }}
      >
        {/* Link accordions — Services / Navigation, mobile only */}
        <div className="md:hidden" style={{ width: '100%', marginBottom: 20 }}>
          <details className="footer-accordion">
            <summary style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: '#F2F4E7', padding: '12px 0', borderBottom: '1px solid rgba(242,244,231,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              Services <span aria-hidden className="chevron" style={{ transition: 'transform 0.2s ease' }}>⌄</span>
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: '14px 0 6px' }}>
              {FOOTER_SERVICE_GROUPS.map((group) => (
                <div key={group.title}>
                  <Link
                    href={group.href}
                    className="footer-nav-link"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: '#F2F4E7', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 12, textDecoration: 'none' }}
                  >
                    {group.title} <span aria-hidden>↗</span>
                  </Link>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="footer-nav-link"
                          style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {group.sub && (
                    <div style={{ marginTop: 20 }}>
                      <Link
                        href={group.sub.href}
                        className="footer-nav-link"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: '#F2F4E7', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 12, textDecoration: 'none' }}
                      >
                        {group.sub.title} <span aria-hidden>↗</span>
                      </Link>
                      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {group.sub.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="footer-nav-link"
                              style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </details>

          <details className="footer-accordion">
            <summary style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: '#F2F4E7', padding: '12px 0', borderBottom: '1px solid rgba(242,244,231,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              Navigation <span aria-hidden className="chevron" style={{ transition: 'transform 0.2s ease' }}>⌄</span>
            </summary>
            <ul style={{ listStyle: 'none', padding: '14px 0 6px', margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="footer-nav-link"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>

        {/* Link columns — Services / Navigation, desktop only */}
        <div
          className="hidden md:grid"
          style={{ width: '100%', gridTemplateColumns: '3fr 1.4fr', gap: 56, marginBottom: 72 }}
        >
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.3rem', fontWeight: 600, color: '#F2F4E7', marginBottom: 36 }}>
              Services
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
              {FOOTER_SERVICE_GROUPS.map((group) => (
                <div key={group.title}>
                  <Link
                    href={group.href}
                    className="footer-nav-link"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: '#F2F4E7', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18, textDecoration: 'none' }}
                  >
                    {group.title} <span aria-hidden>↗</span>
                  </Link>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="footer-nav-link"
                          style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {group.sub && (
                    <div style={{ marginTop: 28 }}>
                      <Link
                        href={group.sub.href}
                        className="footer-nav-link"
                        style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: '#F2F4E7', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 18, textDecoration: 'none' }}
                      >
                        {group.sub.title} <span aria-hidden>↗</span>
                      </Link>
                      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {group.sub.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              className="footer-nav-link"
                            style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.3rem', fontWeight: 600, color: '#F2F4E7', marginBottom: 36 }}>
              Navigation
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: '#F2F4E7', marginBottom: 18 }}>
              Main
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="footer-nav-link"
                    style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'rgba(242,244,231,0.55)', textDecoration: 'none' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Left: logo */}
        <div className="flex justify-center md:justify-start" style={{ width: '100%', paddingTop: 'clamp(12px,2.2vh,24px)', marginBottom: 'clamp(24px,4vh,42px)' }}>
          <Image
            src="/logo.png"
            alt="The Pivot"
            width={100}
            height={100}
            className="w-[170px] h-[170px] md:w-[278px] md:h-[154px]"
            style={{ filter: 'brightness(0) invert(1)', opacity: 0.98, objectFit: 'contain', objectPosition: 'left center' }}
          />
        </div>

        {/* Copyright — mobile only, tight under the logo (desktop keeps it in the bottom row) */}
        <span className="footer-mobile-copyright" style={{
          textAlign: 'center',
          width: '100%',
          marginBottom: 12,
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          color: 'rgba(242,244,231,0.4)',
          letterSpacing: '0.01em',
        }}>
          © {new Date().getFullYear()} The Pivot. All rights reserved.
        </span>

        {/* Bottom row: copyright + nav + icons */}
        <div
          className="flex flex-col xl:flex-row items-center text-center xl:text-left justify-center xl:justify-between gap-5 xl:gap-8"
          style={{
            width: '100%',
            flexWrap: 'wrap',
            borderTop: 'none',
            alignItems: 'center',
          }}
        >
          {/* Copyright — desktop only here */}
          <span className="footer-desktop-copyright" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'rgba(242,244,231,0.62)',
            letterSpacing: '0.01em',
          }}>
            © {new Date().getFullYear()} The Pivot. All rights reserved.
          </span>

          {/* Nav links */}
          <nav className="justify-center xl:justify-start" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 28 }}>
            {[
              { label: 'Privacy policy', href: '/privacy-policy' },
              { label: 'Terms of use', href: '/terms-of-use' },
              { label: 'Status page', href: '/status' },
              { label: 'DMCA', href: '/terms-of-use#dmca' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="footer-nav-link"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  color: 'rgba(242,244,231,0.72)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                  textDecorationColor: 'rgba(242,244,231,0.2)',
                  transition: 'color 0.2s ease, text-decoration-color 0.2s ease',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div className="justify-center xl:justify-start" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {[
            { label: 'LinkedIn',  href: 'https://www.linkedin.com/company/138514670/posts/?feedView=all', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
            { label: 'Facebook',  href: 'https://www.facebook.com/profile.php?id=61592888330472', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
            { label: 'Instagram', href: 'https://www.instagram.com/thepivotonline', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> },
            { label: 'YouTube',   href: 'https://www.youtube.com/@ThePivot.online',   icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88-.46 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg> },
            { label: 'TikTok',    href: 'https://www.tiktok.com/@thepivot.online', icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg> },
          ].map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('/') ? undefined : '_blank'}
              rel={href.startsWith('/') ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className="footer-social-icon"
              style={{
                border: '2px solid rgba(242,244,231,0.88)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(242,244,231,0.96)',
                transition: 'border-color 0.2s ease, color 0.2s ease',
                textDecoration: 'none',
              }}
            >
              {icon}
            </a>
          ))}
          <a
            href="/"
            aria-label="The Pivot home"
            className="footer-favicon-tile"
          >
            <Image src="/icon.png" alt="The Pivot" width={72} height={72} />
          </a>
          </div>

        </div>{/* end bottom row */}
      </div>{/* end barRef */}

      <style>{`
        @media (hover: hover) {
          .footer-nav-link:hover {
            color: #F2F4E7 !important;
            text-decoration-color: rgba(242,244,231,0.6) !important;
          }
          .footer-social-icon:hover {
            border-color: rgba(242,244,231,0.8) !important;
            color: #F2F4E7 !important;
          }
          .footer-favicon-tile:hover {
            transform: scale(1.04);
            filter: brightness(1.08);
          }
        }
        .footer-accordion summary {
          list-style: none;
        }
        .footer-accordion summary::-webkit-details-marker {
          display: none;
        }
        .footer-accordion[open] summary .chevron {
          transform: rotate(180deg);
        }
        .footer-favicon-tile {
          width: clamp(58px, 4vw, 72px);
          height: clamp(58px, 4vw, 72px);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 0 0 auto;
          text-decoration: none;
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .footer-favicon-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .footer-mobile-copyright {
          display: block;
        }
        .footer-desktop-copyright {
          display: none;
        }
        @media (min-width: 1280px) {
          .footer-mobile-copyright {
            display: none;
          }
          .footer-desktop-copyright {
            display: block;
          }
        }
        @media (max-width: 767px) {
          .footer-social-icon {
            border-width: 1.5px !important;
          }
          .footer-social-icon {
            color: #F2F4E7 !important;
          }
          .footer-favicon-tile {
            width: 48px;
            height: 48px;
            border-radius: 9px;
          }
          .footer-social-icon svg {
            width: 1.05rem !important;
            height: 1.05rem !important;
          }
        }
      `}</style>
    </footer>
  )
}
