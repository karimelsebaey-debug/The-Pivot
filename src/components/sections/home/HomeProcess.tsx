'use client'

import { useRef } from 'react'
import { useReveal } from '@/lib/use-reveal'

const STEPS = [
  { title: 'Understand the brief', body: 'Tell us about your goals, audience and references. We ask the questions that shape the work.' },
  { title: 'Define the scope & quote', body: 'We agree on deliverables and timing, then send a tailored quote before any work starts.' },
  { title: 'Create & refine', body: 'We design and produce, share progress, and refine the work with your feedback.' },
  { title: 'Deliver', body: 'You receive final files, ready to use in the formats you need.' },
]

export function HomeProcess() {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  return (
    <section ref={ref} className="home-section home-process on-light" aria-labelledby="process-title">
      <div className="home-container">
        <header className="home-section-head">
          <p className="eyebrow reveal" style={{ color: 'var(--color-ink-soft)' }}>How we work together</p>
          <h2 id="process-title" className="home-h2 reveal">
            From first brief <em>to final files.</em>
          </h2>
        </header>

        <ol className="process-grid">
          {STEPS.map((s, i) => (
            <li key={s.title} className="process-step reveal">
              <p className="process-num" aria-hidden>0{i + 1}</p>
              <h3 className="process-title">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="process-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
