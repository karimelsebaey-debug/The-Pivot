'use client'

import { useEffect, useRef } from 'react'
import { useLenis } from '@/lib/lenis'

/* Page scrollbar for mouse users. A slim gold thumb sits on the right edge; it brightens and widens when the
   pointer comes near the edge or while the page scrolls, and it can be dragged or clicked like a normal scrollbar.
   Touch devices keep the browser's own scrollbar (this renders nothing there). */
const NEAR = 48 // px from the right edge that counts as "near"
const MIN_THUMB = 64
const INSET = 4 // gap above and below the thumb's travel

export function ScrollRail() {
  const lenis = useLenis()
  const railRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const rail = railRef.current
    const thumb = thumbRef.current
    if (!rail || !thumb) return
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    if (!fine.matches) return

    const root = document.documentElement
    root.classList.add('has-rail')
    rail.hidden = false

    let thumbH = MIN_THUMB
    let idle: ReturnType<typeof setTimeout> | undefined
    let dragging = false
    let near = false

    const max = () => Math.max(0, root.scrollHeight - innerHeight)
    const scrollTo = (y: number, immediate: boolean) => {
      const t = Math.max(0, Math.min(max(), y))
      if (lenis) lenis.scrollTo(t, { immediate, force: true })
      else scrollTo0(t, immediate)
    }
    const scrollTo0 = (y: number, immediate: boolean) => window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })

    const layout = () => {
      const m = max()
      rail.classList.toggle('is-off', m < 2)
      thumbH = Math.max(MIN_THUMB, ((innerHeight - INSET * 2) * innerHeight) / root.scrollHeight)
      thumb.style.height = thumbH + 'px'
      place()
    }
    const place = () => {
      const m = max()
      const y = INSET + (m ? (scrollY / m) * (innerHeight - thumbH - INSET * 2) : 0)
      thumb.style.transform = `translate3d(0, ${y}px, 0)`
    }
    const state = () => {
      rail.classList.toggle('is-near', near || dragging)
      rail.classList.toggle('is-drag', dragging)
    }

    const onScroll = () => {
      place()
      rail.classList.add('is-moving')
      clearTimeout(idle)
      idle = setTimeout(() => rail.classList.remove('is-moving'), 900)
    }
    const onMove = (e: PointerEvent) => {
      const n = e.clientX >= innerWidth - NEAR
      if (n !== near) { near = n; state() }
    }
    const onLeave = () => { near = false; state() }

    let startY = 0
    let startScroll = 0
    const onThumbDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      dragging = true
      startY = e.clientY
      startScroll = scrollY
      thumb.setPointerCapture(e.pointerId)
      root.classList.add('rail-dragging')
      state()
    }
    const onThumbMove = (e: PointerEvent) => {
      if (!dragging) return
      const room = innerHeight - thumbH - INSET * 2
      if (room > 0) scrollTo(startScroll + ((e.clientY - startY) * max()) / room, true)
    }
    const onThumbUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      thumb.releasePointerCapture(e.pointerId)
      root.classList.remove('rail-dragging')
      state()
    }
    /* a click on the track moves the page so the thumb centres on the click */
    const onTrackDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.target === thumb) return
      e.preventDefault()
      const room = innerHeight - thumbH - INSET * 2
      if (room > 0) scrollTo(((e.clientY - INSET - thumbH / 2) / room) * max(), false)
    }

    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(document.body)
    addEventListener('resize', layout)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    thumb.addEventListener('pointerdown', onThumbDown)
    thumb.addEventListener('pointermove', onThumbMove)
    thumb.addEventListener('pointerup', onThumbUp)
    thumb.addEventListener('pointercancel', onThumbUp)
    rail.addEventListener('pointerdown', onTrackDown)

    return () => {
      clearTimeout(idle)
      ro.disconnect()
      removeEventListener('resize', layout)
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      thumb.removeEventListener('pointerdown', onThumbDown)
      thumb.removeEventListener('pointermove', onThumbMove)
      thumb.removeEventListener('pointerup', onThumbUp)
      thumb.removeEventListener('pointercancel', onThumbUp)
      rail.removeEventListener('pointerdown', onTrackDown)
      root.classList.remove('has-rail', 'rail-dragging')
    }
  }, [lenis])

  return (
    <div ref={railRef} className="scroll-rail" aria-hidden="true" hidden>
      <div ref={thumbRef} className="scroll-rail-thumb" />
    </div>
  )
}
