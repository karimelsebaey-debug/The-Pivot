'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { PillCTA } from '@/components/ui/PillCTA'
import { useReveal } from '@/lib/use-reveal'

type LinkItem = { label: string; href: string }
type Column = { title: string; href?: string; items: LinkItem[] }

// Every existing service page stays reachable; each appears once.
const SERVICE_COLUMNS: Column[] = [
  {
    title: 'Brand & Design',
    items: [
      { label: 'Branding Services', href: '/services/branding-services' },
      { label: 'Illustration Design', href: '/services/illustration-design' },
      { label: 'Packaging & Merchandise', href: '/services/packaging-merchandise-design' },
      { label: 'Ad Creative', href: '/services/ad-creative' },
    ],
  },
  {
    title: 'Websites & Digital Products',
    items: [
      { label: 'Web Design & Development', href: '/services/web-design' },
      { label: 'Product Design', href: '/services/product-design' },
      { label: 'Design Systems', href: '/services/design-systems' },
    ],
  },
  {
    title: 'Film, Motion & UGC',
    items: [
      { label: 'Video Production', href: '/services/video-production' },
      { label: 'Motion Design', href: '/services/motion-design' },
      { label: 'AI-Powered Creative', href: '/services/ai-powered-creative' },
    ],
  },
  {
    title: 'More capabilities',
    items: [
      { label: 'Social Media Creative', href: '/services/social-media-creative' },
      { label: 'Campaign Strategy', href: '/services/campaign-strategy' },
      { label: 'Concept Creation', href: '/services/concept-creation' },
      { label: 'Presentation Design', href: '/services/presentation-design' },
      { label: 'Copywriting', href: '/services/copywriting' },
      { label: 'Email Creation', href: '/services/email-creation' },
      { label: 'Automation', href: '/services/automation' },
    ],
  },
]

const SIDE_COLUMNS: Column[] = [
  {
    title: 'Consulting',
    href: '/capabilities/consultant',
    items: [
      { label: 'Finance Expert', href: '/services/finance-expert' },
      { label: 'Business Strategist', href: '/services/business-strategist' },
      { label: 'Debt Recovery', href: '/services/debt-recovery' },
    ],
  },
  {
    title: 'THE PIVOT',
    items: [
      { label: 'Selected Work', href: '/selected-work' },
      { label: 'Perspectives', href: '/perspectives' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
]

const LEGAL: LinkItem[] = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms of use', href: '/terms-of-use' },
  { label: 'Status', href: '/status' },
  { label: 'DMCA', href: '/terms-of-use#dmca' },
]

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/138514670/posts/?feedView=all', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61592888330472', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
  { label: 'Instagram', href: 'https://www.instagram.com/thepivotonline', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg> },
  { label: 'YouTube', href: 'https://www.youtube.com/@ThePivot.online', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88-.46 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/></svg> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@thepivot.online', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg> },
]

function FooterColumn({ col }: { col: Column }) {
  return (
    <div className="footer-col">
      {col.href ? (
        <Link href={col.href} className="footer-col-title">{col.title} <span aria-hidden>↗</span></Link>
      ) : (
        <p className="footer-col-title">{col.title}</p>
      )}
      <ul>
        {col.items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="footer-link">{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer({ showCta = true }: { showCta?: boolean }) {
  const footerRef = useRef<HTMLElement>(null)
  useReveal(footerRef)

  return (
    <footer ref={footerRef} className="site-footer">
      {showCta && (
        <section className="footer-cta on-light" aria-labelledby="footer-cta-title">
          <div className="home-container">
            <p className="eyebrow reveal" style={{ color: 'var(--color-ink-soft)' }}>Scope & cost</p>
            <h2 id="footer-cta-title" className="footer-cta-title reveal">
              Have a project <em>in mind?</em>
            </h2>
            <p className="footer-cta-desc reveal">
              Tell us what you need. We&rsquo;ll review the scope and get back to you with a tailored quote.
            </p>
            <div className="reveal">
              <PillCTA href="/contact" label="Contact Us" className="footer-cta-btn" />
            </div>
          </div>
        </section>
      )}

      <div className="footer-bar">
        <div className="home-container">
          <nav aria-label="Footer" className="footer-grid">
            <div className="footer-services">
              {SERVICE_COLUMNS.map((col) => <FooterColumn key={col.title} col={col} />)}
            </div>
            <div className="footer-side">
              {SIDE_COLUMNS.map((col) => <FooterColumn key={col.title} col={col} />)}
            </div>
          </nav>

          <div className="footer-bottom">
            <Link href="/" aria-label="THE PIVOT home" className="footer-logo">
              <Image src="/logo.png" alt="" width={140} height={140} style={{ filter: 'brightness(0) invert(1)', objectFit: 'contain' }} />
            </Link>

            <ul className="footer-social" aria-label="Social">
              {SOCIAL.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="footer-social-icon">
                    {icon}
                  </a>
                </li>
              ))}
            </ul>

            <div className="footer-legal">
              <span>© {new Date().getFullYear()} The Pivot. All rights reserved.</span>
              <ul>
                {LEGAL.map((item) => (
                  <li key={item.href}><Link href={item.href} className="footer-link">{item.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
