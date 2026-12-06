import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { steps } from '../data/site.js'

// Proceso de trabajo en pasos ("steps" en src/data/site.js), con línea de tiempo vertical.
// Cada punto late (animate-ping) con un desfase distinto para crear un efecto de onda.
export default function Process() {
  return (
    <section id="proceso" className="scroll-mt-16 border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="proceso" title="De la idea al lanzamiento">
          Un proceso simple y transparente para que siempre sepas en qué punto está tu proyecto.
        </SectionHeader>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 150} className="group relative border-l border-ink-700 pl-6">
              <span className="absolute -left-[5px] top-1 flex h-2.5 w-2.5">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"
                  style={{ animationDelay: `${i * 400}ms`, animationDuration: '2s' }}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <p className="font-mono text-xs text-ink-500">PASO {i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold transition group-hover:text-accent">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-300">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
