import SectionHeader from './SectionHeader.jsx'
import { services } from '../data/site.js'

export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="servicios" title="Lo que podemos construir juntos">
          Soluciones digitales pensadas para emprendedores, pymes y equipos que quieren trabajar mejor.
        </SectionHeader>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2">
          {services.map((s) => (
            <article key={s.code} className="group bg-ink-900 p-8 transition hover:bg-ink-800">
              <span className="font-mono text-sm text-ink-500 transition group-hover:text-accent">{s.code}</span>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-ink-300">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
