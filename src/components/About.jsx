import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'

// Valores del emprendimiento (lista de la derecha). Edita o agrega frases aquí.
const values = [
  'Comunicación clara y directa en cada etapa.',
  'Código limpio, mantenible y documentado.',
  'Precios justos y cotizaciones transparentes.',
  'Diseño enfocado en tus clientes, no en modas.',
]

export default function About() {
  return (
    <section id="nosotros" className="scroll-mt-16 border-t border-ink-800 bg-ink-900 py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
        <div>
          <SectionHeader tag="nosotros" title="Un emprendimiento con mentalidad de ingeniería">
            Jursa Technologies nace con una idea sencilla: que cualquier negocio, sin importar su tamaño,
            pueda acceder a tecnología bien hecha.
          </SectionHeader>
          <Reveal as="p" delay={300} className="mt-6 text-ink-300">
            {/* TODO: reemplazar con la historia real del emprendimiento */}
            Trabajamos de cerca con cada cliente para entender cómo opera su negocio y construir
            herramientas que de verdad se usen. Cada proyecto es una alianza, no solo una entrega.
          </Reveal>
        </div>

        <ul className="space-y-4 self-center">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v}
              from="right"
              delay={i * 120}
              className="flex gap-4 rounded-xl border border-ink-700 bg-ink-950 p-5 transition duration-300 hover:translate-x-1 hover:border-accent-2/60"
            >
              <span className="font-mono text-sm text-accent-2">{String(i + 1).padStart(2, '0')}</span>
              <span>{v}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
