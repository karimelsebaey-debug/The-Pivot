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
/* home and /pricing use the site's own Navbar and Footer, so the page's own header, menu sheet and footer come out */
const drop = (html: string, from: string, to: string) => {
  const a = html.indexOf(from)
  const b = html.indexOf(to, a)
  if (a < 0 || b < 0) throw new Error('home markup changed: ' + from)
  return html.slice(0, a) + html.slice(b + to.length)
}
const PAGE_MARKUP = drop(drop(drop(HOME_MARKUP, '<header class="nav"', '</header>'), '<nav class="sheet"', '</nav>'), '<footer class="site">', '</footer>')
/* prices have their own page (/pricing); the homepage leaves the pricing section out.
   The homepage shows three films and links to /selected-work for the rest (two more films, the websites and the UGC ads). */
const HOME_PAGE_MARKUP = [
  ['<section class="sec on-paper" id="pricing"', '</section>'],
  ['<button class="fp tall" data-open="aurelia-film"', '</button>'],
  ['<button class="fp tall" data-open="seiko"', '</button>'],
  ['<article class="scene on-paper">', '</article>'],
  ['<article class="scene on-paper ugc">', '</article>'],
].reduce((html, [a, b]) => drop(html, a, b), PAGE_MARKUP)
const WORK_MARKUP =
  '<main id="main">' +
  drop(cut('<section id="work"', '</section>'), '<div class="wrap more">', '</div>').replace('<h2 id="work-h"><em>Selected</em> work</h2>', '<h1 id="work-h"><em>Selected</em> work</h1>') +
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
      dangerouslySetInnerHTML={{ __html: mode === 'work' ? WORK_MARKUP : mode === 'home' ? HOME_PAGE_MARKUP : PAGE_MARKUP }}
    />
  )
}
