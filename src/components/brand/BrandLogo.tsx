/* The Pivot logo: the gold P arrow mark with the name set in Inter Tight.
   tone="light" for dark backgrounds, tone="dark" for light ones. The mark stays gold on both. */
export function BrandLogo({ tone = 'light', size = 32 }: { tone?: 'light' | 'dark'; size?: number }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.32),
        color: tone === 'light' ? '#F2F4E7' : '#0A211F',
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: Math.round(size * 0.66),
        lineHeight: 1,
        letterSpacing: '-0.03em',
        whiteSpace: 'nowrap',
        transition: 'color 200ms ease-in-out',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/home/logo-p.png" alt="" width={Math.round(size * 0.845)} height={size} style={{ height: size, width: 'auto', display: 'block' }} />
      The Pivot
    </span>
  )
}
