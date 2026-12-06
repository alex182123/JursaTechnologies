import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { services } from '../data/site.js'

// Servicios: tarjetas generadas desde "services" en src/data/site.js.
// Al pasar el mouse, la tarjeta sube y una línea de acento crece en el borde superior.
export default function Services() {
  return (
    <section id="servicios" className="scroll-mt-16 border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="servicios" title="Lo que podemos construir juntos">
          Soluciones digitales pensadas para emprendedores, pymes y equipos que quieren trabajar mejor.
        </SectionHeader>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.code}
              delay={i * 120}
              className="group relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900 p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-ink-800"
            >
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              <span className="font-mono text-sm text-ink-500 transition group-hover:text-accent">{s.code}</span>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-ink-300">{s.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
