import { Navbar } from '@/components/nav/Navbar'
import { Footer } from '@/components/sections/Footer'
import { HomePage } from '@/components/home/HomePage'

export const metadata = {
  title: 'Selected Work | The Pivot',
  description: 'Films, ads, websites and UGC by The Pivot, shown full size, with what our clients wrote to us after delivery.',
}

export default function SelectedWork() {
  return (
    <>
      <Navbar />
      <HomePage mode="work" />
      <Footer />
    </>
  )
}
