'use client'

import type { RefObject } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Fades `.reveal` children of `scope` up as they enter the viewport, once.
 * Skipped entirely under prefers-reduced-motion, so content is never hidden.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = gsap.utils.toArray<HTMLElement>('.reveal', scope.current)
      if (!items.length) return
      gsap.set(items, { opacity: 0, y: 24 })
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      })
    })
    return () => mm.revert()
  }, { scope })
}
