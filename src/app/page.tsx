import type { Metadata } from 'next'
import { HomePage } from '@/components/home/HomePage'

export const metadata: Metadata = {
  title: 'The Pivot | Ads, motion graphics and websites',
  description: 'A creative team for founders and modern brands. Ads, motion graphics, UGC, brand identity, websites and social media.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return <HomePage />
}
