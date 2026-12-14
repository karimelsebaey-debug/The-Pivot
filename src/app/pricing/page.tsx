import type { Metadata } from 'next'
import { Navbar } from '@/components/nav/Navbar'
import { Footer } from '@/components/sections/Footer'
import { HomePage } from '@/components/home/HomePage'

export const metadata: Metadata = {
  title: 'Prices | The Pivot',
  description: 'Every price from The Pivot: all ad types and lengths, brand identity, rebranding, social media, websites and 13 more services.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <HomePage mode="pricing" />
      <Footer showCta={false} />
    </>
  )
}
