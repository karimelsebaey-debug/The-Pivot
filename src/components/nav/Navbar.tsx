'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { MegaDropdown } from './MegaDropdown'
import { PillCTA } from '@/components/ui/PillCTA'
import { SERVICE_CATEGORIES } from '@/lib/services-data'

const LIGHT_BG_PAGES = ['/selected-work', '/contact']

const MOB_CAT_STYLE: Record<string, { bg: string; color: string }> = {
  'specialized-production': { bg: '#0A211F', color: '#F7F9F2' },
  'creative-design':        { bg: '#1A4A40', color: '#F7F9F2' },
  'ai-services':            { bg: '#8FCCA8', color: '#0A211F' },
  'consultant':             { bg: '#EAB840', color: '#0A211F' },
}

export function Navbar() {
  const pathname  = usePathname()
  const isLightBg = LIGHT_BG_PAGES.includes(pathname)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [capOpen, setCapOpen] = useState(false)
  const [openCats, setOpenCats] = useState<string[]>([])
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const threshold = 10

    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (closeTimer.current) clearTimeout(closeTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function openDropdown() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }

  function closeDropdown() {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 120)
  }

  const showTopScrim = !scrolled && !isLightBg

  return (
    <header
      style={{
        height: 'var(--header-height)',
        backgroundColor: dropdownOpen ? 'rgba(10,33,31,0.55)' : scrolled ? '#0A211F' : 'transparent',
        backdropFilter: dropdownOpen ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: dropdownOpen ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(246,249,240,0.12)' : '1px solid transparent',
        color: (isLightBg && !scrolled) ? '#0A211F' : '#f6f9f0',
        transition: `background-color 200ms ease-in-out, color 200ms ease-in-out, border-color 200ms ease-in-out`,
      }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center"
    >
      {/* Top scrim — keeps logo/nav legible over bright hero media, taller than the header's own short box */}
      {showTopScrim && (
        <div
          aria-hidden
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0,
            height: 'clamp(120px, 16vh, 200px)',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: -1,
          }}
        />
      )}
      <div
        className="container flex items-center justify-between"
        style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-px)' }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', textDecoration: 'none', userSelect: 'none', position: 'relative', top: '-6px' }}>
          <Image
            src="/logo.png"
            alt="The Pivot"
            width={110}
            height={110}
            style={{ filter: (isLightBg && !scrolled) ? 'brightness(0)' : 'brightness(0) invert(1)', opacity: 0.9, transition: 'filter 200ms ease-in-out' }}
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {/* Services with dropdown */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdown}
            onKeyDown={(e) => { if (e.key === 'Escape') setDropdownOpen(false) }}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropdownOpen(false) }}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm link-underline link-dot"
              style={{ transition: `color var(--t-fast) var(--ease)`, fontWeight: 700 }}
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((o) => !o)}
            >
              Capabilities
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                style={{
                  transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0)',
                  transition: `transform var(--t-med) var(--ease)`,
                }}
              >
                <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {dropdownOpen && (
              <MegaDropdown
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              />
            )}
          </div>

          {[
            { label: 'Selected Work', href: '/selected-work' },
            { label: 'Consulting', href: '/capabilities/consultant' },
            { label: 'Perspectives', href: '/perspectives' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm link-underline link-dot"
              style={{ transition: `color var(--t-fast) var(--ease)`, fontWeight: 700 }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link href="/contact" className="btn-gold">
            <span className="btn-gold-text">Contact Us</span>
            <span className="btn-gold-hover" aria-hidden="true">Contact Us</span>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex md:hidden flex-col gap-1.5 w-6 h-6 justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{ transition: `all var(--t-med) var(--ease)` }}
        >
          <span
            className="block h-px bg-current"
            style={{
              transform: menuOpen ? 'rotate(45deg) translateY(4px)' : 'none',
              transition: `transform var(--t-med) var(--ease)`,
            }}
          />
          <span
            className="block h-px bg-current"
            style={{
              opacity: menuOpen ? 0 : 1,
              transition: `opacity var(--t-med) var(--ease)`,
            }}
          />
          <span
            className="block h-px bg-current"
            style={{
              transform: menuOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
              transition: `transform var(--t-med) var(--ease)`,
            }}
          />
        </button>
      </div>

      {/* Mobile menu — full-screen overlay */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 overflow-y-auto"
          style={{
            backgroundColor: '#F5F4EE',
            color: 'var(--color-ink)',
            zIndex: 200,
            animation: 'fade-in 0.22s var(--ease) forwards',
          }}
        >
          {/* Sticky header row */}
          <div style={{
            position: 'sticky', top: 0,
            backgroundColor: '#F5F4EE',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            height: 'var(--header-height)',
            padding: '0 var(--container-px)',
            borderBottom: '1px solid var(--color-border)',
            zIndex: 1,
          }}>
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image src="/logo.png" alt="The Pivot" width={80} height={80}
                style={{ filter: 'brightness(0)', opacity: 0.85 }} />
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 40, height: 40, borderRadius: '50%',
                border: '1px solid var(--color-border)',
                backgroundColor: 'transparent', cursor: 'pointer',
                color: 'var(--color-ink)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Scrollable body */}
          <div style={{ padding: '28px var(--container-px) 56px' }}>

            {/* Capabilities toggle header */}
            <button
              onClick={() => {
                const next = !capOpen
                setCapOpen(next)
                setOpenCats(next ? SERVICE_CATEGORIES.map((c) => c.slug) : [])
              }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                width: '100%', padding: '16px 0',
                borderBottom: '1px solid var(--color-border)',
                background: 'none', border: 'none', cursor: 'pointer',
              }}
            >
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700,
                letterSpacing: '-0.01em', color: 'var(--color-ink)',
              }}>
                Capabilities
              </span>
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                style={{ transform: capOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease', opacity: 0.28 }}
              >
                <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Service categories — accordion */}
            {capOpen && SERVICE_CATEGORIES.filter((cat) => cat.slug !== 'consultant').map((cat) => {
              const isOpen = openCats.includes(cat.slug)
              return (
                <div key={cat.slug} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  {/* Accordion header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0' }}>
                    <Link
                      href={`/capabilities/${cat.slug}`}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '8px 16px', borderRadius: 999,
                        backgroundColor: MOB_CAT_STYLE[cat.slug]?.bg ?? '#0A211F',
                        color: MOB_CAT_STYLE[cat.slug]?.color ?? '#F7F9F2',
                        fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600,
                        letterSpacing: '-0.01em', textDecoration: 'none',
                      }}
                    >
                      {cat.title}
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                    <button
                      onClick={() => setOpenCats((prev) =>
                        isOpen ? prev.filter((s) => s !== cat.slug) : [...prev, cat.slug]
                      )}
                      aria-expanded={isOpen}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        width: 36, height: 36, borderRadius: '50%',
                        border: '1px solid var(--color-border)',
                        background: 'none', cursor: 'pointer',
                        color: 'var(--color-ink)', flexShrink: 0,
                      }}
                    >
                      <svg
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
                      >
                        <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>

                  {/* Service items — shown when open */}
                  {isOpen && (
                    <div style={{ paddingBottom: 8 }}>
                      {cat.items.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/services/${item.slug}`}
                          onClick={() => setMenuOpen(false)}
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '11px 0 11px 8px', borderTop: '1px solid var(--color-border)',
                            textDecoration: 'none', color: 'var(--color-ink)',
                          }}
                        >
                          <div>
                            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, marginBottom: 2 }}>
                              {item.title}
                            </div>
                            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.73rem', opacity: 0.48, lineHeight: 1.3 }}>
                              {item.description}
                            </div>
                          </div>
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, opacity: 0.28, marginLeft: 12 }}>
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            {/* Nav links */}

            <div style={{ borderTop: '1px solid rgba(10,33,31,0.15)', paddingTop: 8, marginTop: 8 }}>
              {[
                { label: 'Selected Work', href: '/selected-work' },
                { label: 'Consulting', href: '/capabilities/consultant' },
                { label: 'Perspectives', href: '/perspectives' },
                  ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px 0', borderBottom: '1px solid var(--color-border)',
                    textDecoration: 'none', color: 'var(--color-ink)',
                    fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.01em',
                  }}
                >
                  {item.label}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.28 }}>
                    <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div style={{ paddingTop: 32 }}>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-gold"
                style={{ display: 'block', textAlign: 'center' }}
              >
                <span className="btn-gold-text">Contact Us</span>
                <span className="btn-gold-hover" aria-hidden="true">Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
