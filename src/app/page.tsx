import { Navbar } from '@/components/nav/Navbar'
import { VerticalLoopHero } from '@/components/sections/VerticalLoopHero'
import { HomeServices } from '@/components/sections/home/HomeServices'
import { HomeThinking } from '@/components/sections/home/HomeThinking'
import { HomeProcess } from '@/components/sections/home/HomeProcess'
import { Footer } from '@/components/sections/Footer'
import { ProjectViewerProvider } from '@/components/work/ProjectViewer'

export default function Home() {
  return (
    <>
      <Navbar />
      <ProjectViewerProvider>
        <main>
          {/* 1. Opening with the work */}
          <VerticalLoopHero />
          {/* 2. Services & expertise */}
          <HomeServices />
          {/* 3. Why: visual proof from the concepts */}
          <HomeThinking />
          {/* 4. How we work together */}
          <HomeProcess />
        </main>
      </ProjectViewerProvider>
      {/* 5. Contact CTA + 6. footer */}
      <Footer />
    </>
  )
}
