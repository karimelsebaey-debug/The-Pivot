'use client'

import { useEffect, useRef } from 'react'
import { HOME_MARKUP } from './markup'
import { initHome, type HomeMode } from './initHome'
import './home.css'

/* /selected-work shows only the work section and the testimonials, inside the site's own header and footer */
const cut = (from: string, to: string) => {
  const a = HOME_MARKUP.indexOf(from)
  const b = HOME_MARKUP.indexOf(to, a)
  if (a < 0 || b < 0) throw new Error('home markup changed: ' + from)
  return HOME_MARKUP.slice(a, b + to.length)
}
const WORK_MARKUP =
  '<main id="main">' +
  cut('<section id="work"', '</section>').replace('<h2 id="work-h">Selected work</h2>', '<h1 id="work-h">Selected work</h1>') +
  cut('<section class="sec on-paper" id="clients"', '</section>') +
  '</main>' +
  cut('<dialog id="viewer"', '</dialog>')

export function HomePage({ mode = 'home' }: { mode?: HomeMode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    return initHome(root, mode)
  }, [mode])

  return (
    <div
      ref={ref}
      className={mode === 'pricing' ? 'pv pp' : mode === 'work' ? 'pv pw' : 'pv'}
      dangerouslySetInnerHTML={{ __html: mode === 'work' ? WORK_MARKUP : HOME_MARKUP }}
    />
  )
}
