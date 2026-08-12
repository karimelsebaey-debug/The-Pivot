import { Navbar } from '@/components/nav/Navbar'
import { Footer } from '@/components/sections/Footer'
import { PerspectiveSplit } from '@/components/sections/PerspectiveSplit'
import { PerspectiveScrollGroup } from '@/components/sections/PerspectiveScrollGroup'
import { OurValues } from '@/components/sections/OurValues'

export const metadata = {
  title: 'Perspectives — THE PIVOT',
  description: 'Practical thinking on creativity, strategy, AI, and building brands that last.',
}

export default function Perspectives() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
        <PerspectiveScrollGroup>
          <PerspectiveSplit
            image="/images/perspectives/about.jpeg"
            imageAlt="The Pivot team working together"
            imageSide="left"
            label="About The Pivot"
            heading="A creative team for *brands with somewhere to go*"
            fullHeight
          />
          <PerspectiveSplit
            image="/images/perspectives/intro.jpeg"
            imageAlt="The Pivot team on a shoot"
            imageSide="right"
            heading="A senior creative team that brings *strategy, design, and execution* together."
            fullHeight
          />
        </PerspectiveScrollGroup>

        <OurValues />
      </main>
      <Footer />
    </>
  )
}
