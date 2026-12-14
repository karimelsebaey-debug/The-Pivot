import type { Metadata } from 'next'
import { HomePage } from '@/components/home/HomePage'

export const metadata: Metadata = {
  title: 'Prices | The Pivot',
  description: 'Every price from The Pivot: all ad types and lengths, brand identity, rebranding, social media, websites and 13 more services.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return <HomePage mode="pricing" />
}
