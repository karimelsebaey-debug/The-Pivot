'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { BrandLogo } from '@/components/brand/BrandLogo'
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
      { label: 'Our Work', href: '/selected-work' },
      { label: 'Prices', href: '/pricing' },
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

// Solid glyphs in large outlined circles, after the Superside footer
const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/138514670/posts/?feedView=all', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4z"/></svg> },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61592888330472', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.6c0-.85.2-1.3 1.5-1.3H17V2.1C16.6 2 15.4 2 14.1 2 11.3 2 9.6 3.7 9.6 6.6v1.9H7v3.4h2.6V22H14V11.9h2.9l.4-3.4z"/></svg> },
  { label: 'Instagram', href: 'https://www.instagram.com/thepivotonline', icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.6" r="1.25" fill="currentColor" stroke="none"/></svg> },
  { label: 'YouTube', href: 'https://www.youtube.com/@ThePivot.online', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.3V8.7L15.5 12z"/></svg> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@thepivot.online', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round"><path d="M15.6 2.5c.3 2.6 2 4.3 4.6 4.5v3.3c-1.7 0-3.3-.5-4.6-1.4v6.4a5.9 5.9 0 1 1-5.9-5.9h.6v3.4a2.6 2.6 0 1 0 2 2.5V2.5z"/></svg> },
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
            <div className="footer-brand">
              <Link href="/" aria-label="The Pivot, home" className="footer-logo">
                <BrandLogo tone="light" size={44} />
              </Link>
              <p className="footer-copy">© {new Date().getFullYear()} The Pivot. All rights reserved.</p>
            </div>

            <ul className="footer-legal" aria-label="Legal">
              {LEGAL.map((item) => (
                <li key={item.href}><Link href={item.href} className="footer-legal-link">{item.label}</Link></li>
              ))}
            </ul>

            <div className="footer-end">
              <ul className="footer-social" aria-label="Social">
                {SOCIAL.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="footer-social-icon">
                      {icon}
                    </a>
                  </li>
                ))}
              </ul>
              <Link href="/" aria-label="The Pivot, home" className="footer-badge"><span aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
