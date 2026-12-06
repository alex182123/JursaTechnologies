import { heroPhrase, stats } from '../data/site.js'
import { useCountUp, useInView, useTypewriter } from '../hooks/animation.js'

// Dos líneas fijas + frase animada en la tercera, para que el layout no salte.
const titleLines = [
  ['Tecnología', 'a', 'la', 'medida'],
  ['para', 'hacer'],
]

// Un dato del hero. Si tiene "count", el número sube animado al entrar en pantalla;
// si no, muestra "value" tal cual (ej. "1:1").
function Stat({ stat, start, delay }) {
  const count = useCountUp(stat.count ?? 0, start)
  return (
    <div className="animate-word-in" style={{ animationDelay: `${delay}ms` }}>
      <dt className="text-xs text-ink-300 sm:text-sm">{stat.label}</dt>
      <dd className="mt-1 font-mono text-2xl text-ink-100">
        {stat.count !== undefined ? `${count}${stat.suffix}` : stat.value}
      </dd>
    </div>
  )
}

// Portada: título animado, descripción, botones de acción y datos destacados.
// Las animaciones de entrada usan animate-word-in con retrasos escalonados (animationDelay).
export default function Hero() {
  // La frase empieza a escribirse a los 800 ms, cuando ya entró "para hacer".
  const phrase = useTypewriter(heroPhrase, { startMs: 800 })
  const [statsRef, statsInView] = useInView()

  return (
    <section id="inicio" className="grid-bg animate-grid-pan relative overflow-hidden pt-16">
      {/* Luces de fondo difuminadas que flotan despacio (decorativas) */}
      <div className="animate-float pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
      <div className="animate-float-slow pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-accent-2/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="animate-word-in inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900 px-3 py-1 font-mono text-xs text-ink-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Disponible para nuevos proyectos
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {/* Texto completo para lectores de pantalla y SEO; la versión animada se oculta para ellos */}
          <span className="sr-only">Tecnología a la medida para hacer {heroPhrase}</span>
          <span aria-hidden="true">
            {titleLines.map((line, l) => (
              <span key={l} className="block">
                {line.map((word, i) => (
                  <span
                    key={word}
                    className="animate-word-in mr-[0.25em] inline-block"
                    style={{ animationDelay: `${150 + (l * 4 + i) * 90}ms` }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
            {/* Frase que se escribe sola + cursor parpadeante. min-h reserva la línea mientras está vacía */}
            <span
              className="animate-word-in block min-h-[1.25em] text-accent"
              style={{ animationDelay: '700ms' }}
            >
              {phrase}
              <span className="animate-blink ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-accent" />
            </span>
          </span>
        </h1>

        <p className="animate-word-in mt-6 max-w-xl text-lg text-ink-300" style={{ animationDelay: '900ms' }}>
          En Jursa Technologies diseñamos y desarrollamos sitios web, aplicaciones y automatizaciones
          que resuelven problemas reales. Sin plantillas genéricas, sin vueltas.
        </p>

        <div className="animate-word-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: '1050ms' }}>
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-ink-950 shadow-[0_0_0_0] shadow-accent/40 transition hover:-translate-y-0.5 hover:bg-accent-dim hover:shadow-[0_8px_30px_-6px]"
          >
            Solicitar cotización
            <svg viewBox="0 0 20 20" className="h-4 w-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
          <a
            href="#servicios"
            className="rounded-full border border-ink-700 px-6 py-3 font-medium text-ink-100 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            Ver servicios
          </a>
        </div>

        <dl ref={statsRef} className="mt-20 grid max-w-xl grid-cols-3 gap-6 border-t border-ink-700 pt-8">
          {stats.map((s, i) => (
            <Stat key={s.label} stat={s} start={statsInView} delay={1200 + i * 120} />
          ))}
        </dl>
      </div>
    </section>
  )
}
