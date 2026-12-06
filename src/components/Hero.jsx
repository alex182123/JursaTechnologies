import { stats } from '../data/site.js'

export default function Hero() {
  return (
    <section id="inicio" className="grid-bg relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-accent-2/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900 px-3 py-1 font-mono text-xs text-ink-300">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Disponible para nuevos proyectos
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Tecnología a la medida para hacer <span className="text-accent">crecer tu negocio</span>.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-ink-300">
          En Jursa Technologies diseñamos y desarrollamos sitios web, aplicaciones y automatizaciones
          que resuelven problemas reales. Sin plantillas genéricas, sin vueltas.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contacto"
            className="rounded-full bg-accent px-6 py-3 font-medium text-ink-950 transition hover:bg-accent-dim"
          >
            Solicitar cotización
          </a>
          <a
            href="#servicios"
            className="rounded-full border border-ink-700 px-6 py-3 font-medium text-ink-100 transition hover:border-ink-500"
          >
            Ver servicios
          </a>
        </div>

        <dl className="mt-20 grid max-w-xl grid-cols-3 gap-6 border-t border-ink-700 pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-ink-300 sm:text-sm">{s.label}</dt>
              <dd className="mt-1 font-mono text-2xl text-ink-100">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
