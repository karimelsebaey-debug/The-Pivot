'use client'

import { useEffect, useRef } from 'react'
import { HOME_MARKUP } from './markup'
import { initHome } from './initHome'
import './home.css'

/** The homepage, and with pricingOnly the full prices page, ported 1:1 from the approved prototype. */
export function HomePage({ pricingOnly = false }: { pricingOnly?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    return initHome(root, pricingOnly)
  }, [pricingOnly])
  return <div ref={ref} className={pricingOnly ? 'pv pp' : 'pv'} dangerouslySetInnerHTML={{ __html: HOME_MARKUP }} />
}
