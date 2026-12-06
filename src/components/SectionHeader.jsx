import Reveal from './Reveal.jsx'

// Encabezado común de las secciones: etiqueta tipo código (// tag), título y descripción opcional.
// Cada parte aparece escalonada al hacer scroll.
export default function SectionHeader({ tag, title, children }) {
  return (
    <div className="max-w-2xl">
      <Reveal as="p" className="font-mono text-sm text-accent-2">
        // {tag}
      </Reveal>
      <Reveal as="h2" delay={100} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </Reveal>
      {children && (
        <Reveal as="p" delay={200} className="mt-4 text-lg text-ink-300">
          {children}
        </Reveal>
      )}
    </div>
  )
}
