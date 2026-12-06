import SectionHeader from './SectionHeader.jsx'
import { steps } from '../data/site.js'

export default function Process() {
  return (
    <section id="proceso" className="scroll-mt-16 border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="proceso" title="De la idea al lanzamiento">
          Un proceso simple y transparente para que siempre sepas en qué punto está tu proyecto.
        </SectionHeader>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-l border-ink-700 pl-6">
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-accent" />
              <p className="font-mono text-xs text-ink-500">PASO {i + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
