import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { clients, testimonials } from '../data/site.js'

// VISTA PREVIA: logos y testimonios de ejemplo. Reemplazar en src/data/site.js con clientes reales.
function LogoPlaceholder({ name }) {
  return (
    <div className="flex h-16 w-44 shrink-0 items-center justify-center gap-2 rounded-xl border border-dashed border-ink-700 text-ink-500 transition hover:border-accent hover:text-accent">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 15l3-3 2 2 3-4" />
      </svg>
      <span className="font-mono text-sm">{name}</span>
    </div>
  )
}

export default function Clients() {
  // Lista duplicada para que la cinta de logos se desplace sin cortes.
  const loop = [...clients, ...clients]

  return (
    <section id="clientes" className="scroll-mt-16 overflow-hidden border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="clientes" title="Negocios que confían en nosotros">
          Muy pronto vas a ver aquí los proyectos y las marcas con las que trabajamos.
        </SectionHeader>
      </div>

      <Reveal from="scale" className="group relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
        <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
          {loop.map((name, i) => (
            <LogoPlaceholder key={name + i} name={name} />
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal
            as="figure"
            key={t.author}
            delay={i * 150}
            className="rounded-2xl border border-ink-700 bg-ink-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50"
          >
            <span className="block font-serif text-5xl leading-none text-accent" aria-hidden="true">“</span>
            <blockquote className="mt-4 text-ink-300">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 font-mono text-xs text-accent-2">
                {t.author.slice(0, 2).toUpperCase()}
              </span>
              <span>
                <span className="block text-sm font-medium">{t.author}</span>
                <span className="block text-xs text-ink-500">{t.role}</span>
              </span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
