/* The Pivot logo: a small "The" over "Pivot", whose P is the gold arrow mark.
   size is the font size of "Pivot" in px. tone="light" for dark backgrounds, "dark" for light ones; the mark stays gold. */
export function BrandLogo({ tone = 'light', size = 30 }: { tone?: 'light' | 'dark'; size?: number }) {
  return (
    <span
      role="img"
      aria-label="The Pivot"
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        color: tone === 'light' ? '#F2F4E7' : '#0A211F',
        fontFamily: 'var(--font-body)',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        transition: 'color 200ms ease-in-out',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: Math.round(size * 0.36), fontWeight: 600, letterSpacing: '-0.01em', marginBottom: Math.round(size * 0.07) }}>
        The
      </span>
      <span aria-hidden="true" style={{ fontSize: size, fontWeight: 700, letterSpacing: '-0.035em', display: 'inline-flex', alignItems: 'baseline' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/logo-p.png" alt="" width={120} height={142} style={{ height: '0.8em', width: 'auto', display: 'block', marginRight: '0.015em' }} />
        <span>ivot</span>
      </span>
    </span>
  )
}
