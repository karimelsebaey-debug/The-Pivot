'use client'

import { useEffect, useState } from 'react'
import type { MediaItem } from '@/lib/services-data'

/*
 * Our own work beside the hero text. Desktop: two tall cards on the right,
 * the second set lower. Phones: the first piece fills the hero behind the text.
 */
export function HeroWork({ items, isMobile }: { items: MediaItem[]; isMobile: boolean }) {
  const [still, setStill] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  if (!items.length) return null

  if (isMobile) {
    const item = items[0]
    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        <Media item={item} still={still} className="hw-bg" />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background:
              'linear-gradient(to top, rgba(10,33,31,0.96) 0%, rgba(10,33,31,0.7) 42%, rgba(10,33,31,0.15) 72%, rgba(10,33,31,0.35) 100%)',
          }}
        />
      </div>
    )
  }

  return (
    <div className="hw" aria-label="Examples of our work">
      {items.slice(0, 2).map((item, i) => (
        <figure key={item.src} className={`hw-card hw-card-${i}`}>
          <Media item={item} still={still} />
          {item.credit && <figcaption className="work-credit">{item.credit}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function Media({ item, still, className }: { item: MediaItem; still: boolean; className?: string }) {
  const style = { objectPosition: item.objectPosition ?? 'center' }
  if (item.type === 'image') {
    return <img src={item.src} alt={item.credit ?? item.label} className={className} style={style} />
  }
  return (
    <video
      key={still ? 'still' : 'play'}
      src={item.src}
      poster={item.poster}
      autoPlay={!still}
      muted
      loop
      playsInline
      preload={still ? 'none' : 'auto'}
      aria-label={item.credit ?? item.label}
      className={className}
      style={style}
    />
  )
}
