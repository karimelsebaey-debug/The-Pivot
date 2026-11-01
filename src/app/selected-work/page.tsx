import { Navbar } from '@/components/nav/Navbar'
import { Footer } from '@/components/sections/Footer'
import { CaseStudyGrid } from '@/components/sections/CaseStudyGrid'
import { ProjectViewerProvider } from '@/components/work/ProjectViewer'
import { CASE_STUDIES } from '@/lib/work-data'

export const metadata = {
  title: 'Selected Work — THE PIVOT',
  description: 'Concept projects across brand, websites, apps, film and UGC, made to show how THE PIVOT thinks and executes.',
}

export default function SelectedWork() {
  return (
    <>
      <Navbar />
      <ProjectViewerProvider deepLink>
        <main style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', paddingTop: '120px' }}>
          <div style={{ maxWidth: '1216px', margin: '0 auto', padding: '0 clamp(20px, 4vw, 64px)' }}>
            <p className="eyebrow" style={{ textAlign: 'center', color: 'var(--color-ink-soft)', marginBottom: '1rem' }}>
              Concept Projects
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: 'var(--color-ink)',
              textAlign: 'center',
              maxWidth: '900px',
              margin: '0 auto 1.25rem',
            }}>
              Selected work across brand, digital and <em>film.</em>
            </h1>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)',
              lineHeight: 1.55,
              letterSpacing: '-0.01em',
              color: 'var(--color-ink-soft)',
              textAlign: 'center',
              maxWidth: '640px',
              margin: '0 auto clamp(40px, 6vw, 64px)',
            }}>
              Self-initiated concepts, made to show how we think, design and produce. Open any project to see the brief,
              the creative direction and what was made.
            </p>
          </div>

          <CaseStudyGrid items={CASE_STUDIES} />
        </main>
      </ProjectViewerProvider>
      <Footer />
    </>
  )
}
