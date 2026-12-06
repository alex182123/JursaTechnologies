import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { clients } from '../data/site.js'

// Mínimo de logos por vuelta para que la cinta cubra pantallas anchas sin huecos.
const MIN_PER_LOOP = 10

// Color de fondo detectado por logo (la cinta repite cada logo, así se calcula una sola vez).
const edgeColorCache = new Map()

// Promedia los píxeles del contorno de la imagen. Devuelve null si el contorno es casi todo transparente.
function getEdgeColor(img) {
  const scale = Math.min(1, 120 / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  let r = 0, g = 0, b = 0, opaque = 0, total = 0
  const add = (x, y) => {
    const i = (y * w + x) * 4
    total++
    if (data[i + 3] < 128) return
    r += data[i]
    g += data[i + 1]
    b += data[i + 2]
    opaque++
  }
  for (let x = 0; x < w; x++) {
    add(x, 0)
    add(x, h - 1)
  }
  for (let y = 1; y < h - 1; y++) {
    add(0, y)
    add(w - 1, y)
  }

  if (opaque < total / 2) return null
  return `rgb(${Math.round(r / opaque)}, ${Math.round(g / opaque)}, ${Math.round(b / opaque)})`
}

function ClientLogo({ client }) {
  const src = client.logo ? `${import.meta.env.BASE_URL}${client.logo}` : null
  // bg en site.js fija el color a mano; si no, se detecta del contorno del logo. Blanco mientras carga o si es transparente.
  const [edgeColor, setEdgeColor] = useState(() => edgeColorCache.get(src) ?? null)
  const background = client.bg ?? edgeColor ?? '#ffffff'

  function handleLoad(e) {
    if (client.bg) return
    if (edgeColorCache.has(src)) {
      setEdgeColor(edgeColorCache.get(src))
      return
    }
    let color = null
    try {
      color = getEdgeColor(e.currentTarget)
    } catch {
      // Canvas bloqueado (imagen de otro dominio): se queda en blanco.
    }
    edgeColorCache.set(src, color)
    setEdgeColor(color)
  }

  if (src) {
    return (
      <div
        style={{ backgroundColor: background }}
        className="flex h-20 w-56 shrink-0 items-center justify-center overflow-hidden rounded-xl px-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20"
      >
        <img
          src={src}
          alt={client.name}
          loading="lazy"
          onLoad={handleLoad}
          className="max-h-16 max-w-full object-contain"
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
