import { gsap, ScrollTrigger } from '@/lib/gsap'
import { M, COLS, H, UGC, SERVICES, DURATIONS, ADS, TIERS, WEB, IDX, TABS, AD_CARDS, WHATSAPP, type TierGroup } from './data'

/*
 * Behaviour of the homepage, ported from the approved prototype:
 * renders the lists and price panels, plays videos only while on screen,
 * the work viewer, nav, testimonial carousel, contact form and the scroll motion.
 * Returns a cleanup function that removes every listener, observer and animation.
 */

const MEDIA = '/home/'

const esc = (s: string) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const fileOf = (id: string) => (M[id].l ? id + '-loop' : id)
const mediaEl = (id: string) =>
  M[id].i
    ? `<img src="${MEDIA}${id}.jpg" alt="" loading="lazy" decoding="async">`
    : `<video muted loop playsinline preload="none" poster="${MEDIA}${fileOf(id)}.jpg" data-src="${MEDIA}${fileOf(id)}.mp4"></video>`
const tile = (id: string, dup?: boolean) =>
  `<button class="tile" data-open="${id}" style="aspect-ratio:${H[id]}"${dup ? ' aria-hidden="true" tabindex="-1"' : ''} aria-label="${esc(M[id].t)}, ${esc(M[id].k)}. Open">${mediaEl(id)}<span class="cap"><span>${esc(M[id].k)}</span><b>${esc(M[id].t)}</b></span></button>`
const usd = (n: number) => `$${n}`

const CUSTOM = `<div class="pcard custom"><h4>Whole campaign</h4><p class="for">Several services, one price, agreed before we start.</p><div class="price"></div><ul><li>Ads, motion, identity, social and web from one team</li><li>One written quote that lists every file you get</li><li>Half on approval, half before the final files</li><li>Usage rights pass to you once paid in full</li></ul><div class="go"><a class="pill" href="${WHATSAPP}">Let’s talk</a></div></div>`
const CUSTOM_ROW = CUSTOM.replace('<div class="price"></div><ul>', '<ul>').replace('</ul><div class="go">', '</ul><div></div><div class="go">')
const WIDE = `<div class="pwide"><div><h4>Need more than one service?</h4><p>Tell us the whole job and we send one written price for it, with every file listed, before any work starts.</p></div><a class="pill" href="${WHATSAPP}">Let’s talk</a></div>`

const adsCards = () =>
  `<p class="pnote"><b>Every ad includes</b> the concept and script, a storyboard, production and editing, and agreed revision rounds.</p><div class="pcards sub">${AD_CARDS.map(([i, f, top, ttl]) => {
    const r = ADS[i]
    return `<div class="pcard${top ? ' top' : ''}"><h4>${esc(ttl)}${i === 4 ? '<span class="tag">Most requested</span>' : ''}</h4><p class="for">${esc(f)}</p><div class="opts">${r.p
      .slice(0, 4)
      .map((c, j) => (c ? `<div class="opt"><span>${DURATIONS[j]}</span><span><b>${usd(c[1])}</b></span></div>` : ''))
      .join('')}</div><div></div><div class="go"><a class="pill" href="#contact" data-pick="Ads">${top ? 'Talk to our team' : 'Request a quote'}</a></div></div>`
  }).join('')}${CUSTOM_ROW}</div>`

const adsTable = () =>
  `<p class="pnote"><b>Every ad includes</b> the concept and script, a storyboard, production and editing, and agreed revision rounds. Pick the type and the length.</p>
    <div class="ads-wrap"><table class="ads"><thead><tr><th>Type of ad</th>${DURATIONS.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${ADS.map(
      (r) =>
        `<tr><td><div class="t">${esc(r.t)}${r.hot ? '<em>Most requested</em>' : ''}</div><div class="d">${esc(r.d)}</div></td>${r.p
          .map(
            (c, j) =>
              `<td data-l="${DURATIONS[j].replace('Each extra min', '+1 min')}">${c ? `<b>${j === 4 ? '+' : ''}${usd(c[1])}</b>` : '<span class="na">From 30s</span>'}</td>`,
          )
          .join('')}</tr>`,
    ).join('')}</tbody></table></div>${WIDE}`

const webCards = () =>
  `<p class="pnote"><b>Every website includes</b> a responsive design for all devices, your brand, and agreed revision rounds.</p><div class="pcards sub">${WEB.map(
    (w) =>
      `<div class="pcard"><h4>${esc(w.h)}${w.tag ? `<span class="tag">${w.tag}</span>` : ''}</h4><p class="for">${esc(w.p)}</p><div class="opts">${w.o
        .map((o) => `<div class="opt"><span>${esc(o[0])}</span><span><b>${usd(o[2])}</b></span></div>`)
        .join('')}</div>${w.l ? `<ul>${w.l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<div></div>'}<div class="go"><a class="pill" href="#contact" data-pick="Website">Request a quote</a></div></div>`,
  ).join('')}</div>${WIDE}`

const tierCards = (g: TierGroup) =>
  `<p class="pnote">${g.note}</p><div class="pcards sub">${g.t
    .map((t, i) => {
      const prev = g.t[i - 1]
      const from = prev ? prev.n : 0
      const lis = (prev ? [`<li class="ev">Everything in ${esc(prev.h)}</li>`] : []).concat(g.items.slice(from, t.n).map((x) => `<li>${esc(x)}</li>`))
      return `<div class="pcard${t.top ? ' top' : ''}"><h4>${esc(t.h)}${t.tag ? `<span class="tag">${t.tag}</span>` : ''}</h4><p class="for">${esc(t.for)}</p><div class="price"><div class="amt"><small>From</small><b>${usd(t.w)}</b><span>${g.per || ''}</span></div></div><ul>${lis.join('')}</ul><div class="go"><a class="pill" href="#contact" data-pick="${g.pick}">${t.top ? 'Talk to our team' : g.per ? 'Choose this plan' : 'Choose this package'}</a></div></div>`
    })
    .join('')}${CUSTOM}</div>`

export type HomeMode = 'home' | 'pricing' | 'work'

/* home: the full page. pricing: /pricing (same markup, other sections hidden). work: /selected-work (work + testimonials only). */
export function initHome(root: HTMLElement, mode: HomeMode): () => void {
  const pricingOnly = mode === 'pricing'
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as T
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)]
  const ac = new AbortController()
  const signal = ac.signal
  const observers: IntersectionObserver[] = []
  const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches

  /* lists */
  const loops = $('#loops')
  if (loops) loops.innerHTML = COLS.map(
    (c, i) =>
      `<div class="col${i === 1 ? ' down' : ''}"><div class="track" style="--dur:${[64, 78, 70][i]}s">${c.map((id) => tile(id)).join('')}${c.map((id) => tile(id, true)).join('')}</div></div>`,
  ).join('')
  const ugcRow = $('#ugc-row')
  if (ugcRow) ugcRow.innerHTML = UGC.map(
    (id) =>
      `<button data-open="${id}" aria-label="${esc(M[id].t)}, ${esc(M[id].k)}. Watch with sound">${mediaEl(id)}<span class="cap"><b>${esc(M[id].t)}</b><span>${esc(M[id].k)}</span></span></button>`,
  ).join('')
  const list = $('#svc-list')
  if (list) list.innerHTML = SERVICES.map(
    (s, i) =>
      `<li${i ? '' : ' class="on"'}><button class="svc-row" data-i="${i}" aria-expanded="${!i}"><h3>${esc(s.h)}</h3><span class="k">${esc(s.k)}</span><p>${esc(s.p)}</p><ul>${s.d.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></button><div class="thumb">${mediaEl(s.m)}</div></li>`,
  ).join('')

  /* videos load and play only while on screen */
  const vio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        const v = e.target as HTMLVideoElement
        if (e.isIntersecting) {
          if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src
          if (motionOK) v.play().catch(() => {})
        } else v.pause()
      }),
    { rootMargin: '120px 0px' },
  )
  observers.push(vio)
  const watch = (v: HTMLVideoElement) => vio.observe(v)

  /* services: one live preview; a new card deals in over the old one */
  const preview = $('#preview')
  const setPreview = (i: number) => {
    if (!preview) return
    const s = SERVICES[i]
    const layer = document.createElement('div')
    layer.className = 'layer'
    layer.innerHTML = mediaEl(s.m) + `<span class="cap">${esc(M[s.m].t)}</span>`
    preview.appendChild(layer)
    const v = layer.querySelector('video')
    if (v) watch(v)
    const old = [...preview.children].slice(0, -1)
    if (motionOK && old.length) {
      gsap.fromTo(layer, { yPercent: 14, rotation: 7, scale: 0.9, autoAlpha: 0 }, { yPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo.out' })
      old.forEach((o) => gsap.to(o, { rotation: -5, scale: 0.94, autoAlpha: 0, duration: 0.5, ease: 'power2.out', onComplete: () => o.remove() }))
    } else old.forEach((o) => o.remove())
  }

  /* pricing tabs */
  const tabs = $('#tabs')
  const panel = $('#panel')
  const renderPanel = (k: string) => {
    if (k === 'ads') return pricingOnly ? adsTable() : adsCards()
    if (k === 'web') return webCards()
    return tierCards(TIERS[k as keyof typeof TIERS])
  }
  if (tabs) tabs.innerHTML = TABS.map(
    ([k, l], i) => `<button role="tab" id="tab-${k}" data-k="${k}" aria-selected="${!i}" aria-controls="panel" tabindex="${i ? -1 : 0}">${l}</button>`,
  ).join('')
  const selTab = (k: string, focus?: boolean) => {
    tabs.querySelectorAll<HTMLButtonElement>('button').forEach((b) => {
      const on = b.dataset.k === k
      b.setAttribute('aria-selected', String(on))
      b.tabIndex = on ? 0 : -1
      if (on && focus) b.focus()
    })
    panel.setAttribute('aria-labelledby', 'tab-' + k)
    panel.innerHTML = renderPanel(k)
  }
  tabs?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('button')
    if (b?.dataset.k) selTab(b.dataset.k)
  })
  tabs?.addEventListener('keydown', (e) => {
    const ks = TABS.map((t) => t[0])
    const cur = ks.indexOf(tabs.querySelector<HTMLButtonElement>('[aria-selected=true]')?.dataset.k ?? 'ads')
    if (e.key === 'ArrowRight') { e.preventDefault(); selTab(ks[(cur + 1) % ks.length], true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); selTab(ks[(cur - 1 + ks.length) % ks.length], true) }
  })
  if (tabs) selTab('ads')
  if (mode !== 'home')
    $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      const h = a.getAttribute('href') as string
      if (!['#pricing', '#contact', '#main'].includes(h)) a.setAttribute('href', h === '#top' ? '/' : '/' + h)
    })
  const idx = $('#idx')
  if (idx) idx.innerHTML = IDX.map(([n, d, p]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span><i><small>from</small>${usd(p)}</i></li>`).join('')

  /* footer wordmark spans the full width */
  const wm = $('.wordmark')
  const wmi = wm?.querySelector('i') as HTMLElement
  const fitWM = () => {
    if (!wm) return
    wm.style.fontSize = '100px'
    const cs = getComputedStyle(wm)
    const room = wm.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
    wm.style.fontSize = (100 * room) / wmi.scrollWidth + 'px'
  }
  fitWM()
  addEventListener('resize', fitWM, { signal })
  addEventListener('load', fitWM, { signal })
  document.fonts?.addEventListener('loadingdone', fitWM, { signal })
  document.fonts?.ready.then(() => !signal.aborted && fitWM())
  const refit = setTimeout(fitWM, 1500)

  $$<HTMLVideoElement>('video[data-src]').forEach(watch)
  setPreview(0)

  let cur = 0
  const activate = (i: number) => {
    list?.querySelectorAll(':scope > li').forEach((li, j) => {
      li.classList.toggle('on', j === i)
      li.querySelector('.svc-row')?.setAttribute('aria-expanded', String(j === i))
    })
    setPreview(i)
  }
  list?.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('.svc-row')
    if (b) { cur = +(b.dataset.i ?? 0); activate(cur) }
  })
  if (list && matchMedia('(hover:hover)').matches)
    list.addEventListener('mouseover', (e) => {
      const b = (e.target as Element).closest<HTMLElement>('.svc-row')
      if (b && +(b.dataset.i ?? 0) !== cur) { cur = +(b.dataset.i ?? 0); activate(cur) }
    })

  /* hero loop pauses when off screen */
  const hio = new IntersectionObserver(([e]) => loops?.classList.toggle('paused', !e.isIntersecting))
  if (loops) hio.observe(loops)
  observers.push(hio)

  /* viewer */
  const dlg = $<HTMLDialogElement>('#viewer')
  const vv = $<HTMLVideoElement>('#v-video')
  const vi = $<HTMLImageElement>('#v-img')
  let opener: HTMLElement | null = null
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-open]')
    if (b?.dataset.open) {
      const id = b.dataset.open
      const m = M[id]
      opener = b
      $('#v-kind').textContent = m.k
      $('#v-title').textContent = m.t
      $('#v-note').textContent = m.n
      $('#v-src').textContent = m.client ? `Client project for ${m.t}, made by The Pivot team.` : 'Concept work by The Pivot team, not a client commission.'
      if (m.i) {
        vv.hidden = true
        vi.hidden = false
        vi.src = `${MEDIA}${id}.jpg`
        vi.alt = m.t
        dlg.showModal()
      } else {
        vi.hidden = true
        vv.hidden = false
        vv.muted = !m.l
        vv.loop = !m.l
        vv.poster = `${MEDIA}${fileOf(id)}.jpg`
        vv.src = `${MEDIA}${id}.mp4`
        dlg.showModal()
        vv.play().catch(() => { vv.muted = true; vv.play().catch(() => {}) })
      }
    }
    const a = (e.target as Element).closest<HTMLElement>('[data-pick]')
    if (a) {
      const c = root.querySelector<HTMLInputElement>(`.chips input[value="${a.dataset.pick}"]`)
      if (c) c.checked = true
    }
  })
  $('#vclose').addEventListener('click', () => dlg.close())
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
  dlg.addEventListener('close', () => { vv.pause(); vv.removeAttribute('src'); vv.load(); opener?.focus() })

  /* nav */
  const nav = $('#nav')
  const navLinks = $$<HTMLAnchorElement>('.nav ul a')
  const secIO = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) navLinks.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id))) }),
    { rootMargin: '-45% 0px -50% 0px' },
  )
  observers.push(secIO)
  ;['work', 'services', 'pricing', 'contact'].forEach((id) => { const el = root.querySelector('#' + id); if (el) secIO.observe(el) })
  if (nav) {
    const onScroll = () => nav.classList.toggle('solid', scrollY > 40)
    addEventListener('scroll', onScroll, { passive: true, signal })
    onScroll()
    const burger = $('#burger')
    const setMenu = (open: boolean) => {
      root.classList.toggle('menu-open', open)
      burger.setAttribute('aria-expanded', String(open))
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      nav.classList.toggle('solid', open || scrollY > 40)
    }
    burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')))
    $('#sheet').addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false) })
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false) }, { signal })
  }

  /* testimonials */
  const q = $('#quotes')
  const qs = [...q.children] as HTMLElement[]
  const qc = $('#qcount')
  let qi = 0
  const goQ = (i: number) => {
    qi = Math.max(0, Math.min(qs.length - 1, i))
    q.scrollTo({ left: qs[qi].offsetLeft - q.offsetLeft, behavior: motionOK ? 'smooth' : 'auto' })
  }
  $('#qprev').addEventListener('click', () => goQ(qi - 1))
  $('#qnext').addEventListener('click', () => goQ(qi + 1))
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goQ(qi + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goQ(qi - 1) }
  })
  q.addEventListener('scroll', () => {
    const x = q.scrollLeft
    let best = 0
    qs.forEach((el, i) => { if (Math.abs(el.offsetLeft - q.offsetLeft - x) < Math.abs(qs[best].offsetLeft - q.offsetLeft - x)) best = i })
    qi = best
    qc.textContent = `${best + 1} of ${qs.length}`
  }, { passive: true })

  /* contact form (not sent anywhere yet) */
  const form = $<HTMLFormElement>('#form')
  const err = $('#e-top')
  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const fN = $<HTMLInputElement>('#f-name')
    const fR = $<HTMLInputElement>('#f-reach')
    const name = fN.value.trim()
    const reach = fR.value.trim()
    const miss = [!name && 'your name', !reach && 'an email or WhatsApp number'].filter(Boolean)
    form.querySelectorAll('input').forEach((i) => i.removeAttribute('aria-invalid'))
    if (miss.length) {
      err.textContent = `Add ${miss.join(' and ')} so we can reply.`
      if (!name) fN.setAttribute('aria-invalid', 'true')
      if (!reach) fR.setAttribute('aria-invalid', 'true')
      ;(!name ? fN : fR).focus()
      return
    }
    err.textContent = ''
    form.style.display = 'none'
    const s = $('#sent')
    s.style.display = 'block'
    s.focus()
  })

  /* scroll motion, one move per section. Off for reduced motion. */
  const mm = gsap.matchMedia(root)
  if (!pricingOnly)
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 900px)', mid: '(min-width: 768px)' }, (ctx) => {
      const { ok, wide, mid } = ctx.conditions as { ok: boolean; wide: boolean; mid: boolean }
      if (!ok) return
      /* hero: the headline rises word by word, the reels slide up; scrolling away splits them apart */
      const h1 = $('#h1')
      /* split into words for the rise; words inside <em> keep their serif italic */
      if (h1 && !h1.querySelector('.w'))
        h1.innerHTML = [...h1.childNodes]
          .flatMap((n) => (n.textContent ?? '').split(/\s+/).filter(Boolean).map((w) => (n.nodeName === 'EM' ? `<em>${esc(w)}</em>` : esc(w))))
          .map((w) => `<span class="w"><span>${w}</span></span>`)
          .join(' ')
      const cols = $$('#loops .col')
      if (h1) gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(root.querySelectorAll('#h1 .w>span'), { yPercent: 110, duration: 1.1, stagger: 0.07 }, 0.15)
        .from(root.querySelectorAll('.hero .lede, .hero-actions'), { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.55)
        .from(cols, { yPercent: 18, opacity: 0, duration: 1.4, stagger: 0.12 }, 0.1)
      if (wide && h1) {
        const out = { trigger: $('.hero'), start: 'top top', end: 'bottom top', scrub: 0.5 }
        gsap.to($('.hero-copy'), { x: -80, opacity: 0.15, ease: 'none', scrollTrigger: out })
        cols.forEach((c, i) => gsap.to(c, { yPercent: [-14, 10, -22][i], ease: 'none', scrollTrigger: out }))
      }
      /* client names rise in one after another */
      const logos = root.querySelectorAll('.logos li')
      if (logos.length)
        gsap.from(logos, { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: $('.logos'), start: 'top 92%' } })
      /* the challenge: the headline starts dim and lights up word by word with the scroll, then the paragraph follows */
      const ch = $('#ch-h')
      if (ch) {
        if (!ch.querySelector('.cw'))
          ch.innerHTML = [...ch.childNodes]
            .flatMap((n) => (n.textContent ?? '').split(/\s+/).filter(Boolean).map((w) => (n.nodeName === 'EM' ? `<em class="cw">${esc(w)}</em>` : `<span class="cw">${esc(w)}</span>`)))
            .join(' ')
        gsap.fromTo(ch.querySelectorAll('.cw'), { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: ch, start: 'top 82%', end: wide ? 'bottom 42%' : 'bottom 55%', scrub: 0.6 } })
        gsap.from($('.challenge .label'), { y: 16, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: ch, start: 'top 85%' } })
        gsap.from($('.challenge .lede'), { y: 24, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: ch, start: 'bottom 60%' } })
      }
      /* films tilt in from below, lie flat at the centre, tilt out above; the title shows while flat */
      $$('.fp').forEach((fp) => {
        const card = fp.querySelector('.fp-in')
        const cap = fp.querySelector('.fp-cap')
        const k = wide ? 1 : 0.6
        gsap.timeline({ scrollTrigger: { trigger: fp, start: 'top bottom', end: 'bottom top', scrub: 0.4 } })
          .fromTo(card, { rotationX: 48 * k, rotationZ: -4 * k, scale: 0.72, yPercent: 10 }, { rotationX: 0, rotationZ: 0, scale: 1, yPercent: 0, ease: 'none', duration: 0.44 })
          .to(card, { rotationX: 0, duration: 0.12 })
          .to(card, { rotationX: -48 * k, rotationZ: 4 * k, scale: 0.72, yPercent: -10, ease: 'none', duration: 0.44 })
          .fromTo(cap, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, 0.34)
          .to(cap, { opacity: 0, y: -30, duration: 0.1, ease: 'power2.in' }, 0.56)
      })
      /* process cards stack; the covered card shrinks and dims */
      if (wide) {
        const cards = $$('.steps li')
        cards.slice(0, -1).forEach((c, i) =>
          gsap.to(c, { scale: 0.94, '--dim': 0.55, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: `top ${96 + (i + 1) * 20}px`, scrub: true } }),
        )
      }
      /* UGC phones start as a fanned stack and deal out into the row */
      if (mid && ugcRow) {
        const row = ugcRow
        const cards = [...row.children] as HTMLElement[]
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 30%', scrub: 0.6 } })
        cards.forEach((c, i) =>
          tl.from(c, {
            x: () => { const r = row.getBoundingClientRect(); const b = c.getBoundingClientRect(); return r.left + r.width / 2 - (b.left + b.width / 2) + (i - 1.5) * 26 },
            y: () => (i % 2 ? -parseFloat(getComputedStyle(c).marginTop) : 0) + 60,
            rotation: [-9, -3, 4, 10][i],
            scale: 0.86,
            ease: 'power2.out',
          }, 0),
        )
        tl.from(cards.map((c) => c.querySelector('.cap')), { autoAlpha: 0, duration: 0.25 }, 0.75)
      }
      /* footer wordmark letters rise into place */
      if (wm) gsap.from(root.querySelectorAll('.wordmark span'), {
        yPercent: 105, stagger: 0.04, ease: 'none',
        scrollTrigger: { trigger: $('footer.site'), start: 'top 95%', end: 'bottom bottom', scrub: 0.5 },
      })
    })
  /* positions settle after fonts and the page transition */
  const refresh = setTimeout(() => ScrollTrigger.refresh(), 600)

  return () => {
    clearTimeout(refresh)
    clearTimeout(refit)
    ac.abort()
    observers.forEach((o) => o.disconnect())
    mm.revert()
    if (preview) gsap.killTweensOf(preview.children)
    if (dlg.open) dlg.close()
  }
}
