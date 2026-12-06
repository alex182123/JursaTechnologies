import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { clients } from '../data/site.js'

// Mínimo de logos por vuelta para que la cinta cubra pantallas anchas sin huecos.
const MIN_PER_LOOP = 10

function ClientLogo({ client }) {
  if (client.logo) {
    return (
      <div className="flex h-20 w-56 shrink-0 items-center justify-center rounded-xl bg-white px-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20">
        <img
          src={`${import.meta.env.BASE_URL}${client.logo}`}
          alt={client.name}
          loading="lazy"
          className="max-h-12 max-w-full object-contain"
        />
      </div>
    )
  }

  return (
    <div className="flex h-20 w-56 shrink-0 items-center justify-center gap-2 rounded-xl border border-dashed border-ink-700 text-ink-500 transition hover:border-accent hover:text-accent">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M12 8v8M8 12h8" />
      </svg>
      <span className="font-mono text-sm">{client.name}</span>
    </div>
  )
}

export default function Clients() {
  // Se repite la lista hasta llenar una vuelta, y la vuelta se duplica para un desplazamiento continuo.
  const repeats = Math.ceil(MIN_PER_LOOP / clients.length)
  const lap = Array.from({ length: repeats }, () => clients).flat()
  const loop = [...lap, ...lap]

  return (
    <section id="clientes" className="scroll-mt-16 overflow-hidden border-t border-ink-800 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader tag="clientes" title="Negocios que confían en nosotros">
          Algunas de las marcas con las que hemos trabajado.
        </SectionHeader>
      </div>

      <Reveal from="scale" className="group relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
        <ul className="animate-marquee flex w-max gap-4 py-2 group-hover:[animation-play-state:paused]">
          {loop.map((client, i) => (
            <li key={i} aria-hidden={i >= clients.length ? 'true' : undefined}>
              <ClientLogo client={client} />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
