import { useEffect, useState } from 'react'
import { themes } from '../data/site.js'

const STORAGE_KEY = 'jursa-theme'

// Tema inicial: ?tema=azul en la URL, luego el último elegido, luego "original".
function getInitialTheme() {
  const fromUrl = new URLSearchParams(window.location.search).get('tema')
  const saved = fromUrl || localStorage.getItem(STORAGE_KEY)
  return themes.some((t) => t.id === saved) ? saved : 'original'
}

// Selector flotante de paleta de colores (abajo a la derecha).
// Cambiar de tema solo cambia el atributo data-theme de <html>; los colores
// se redefinen en src/index.css, así que ningún componente necesita saber del tema.
export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(getInitialTheme)

  // Aplica el tema y lo guarda para la próxima visita.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1 rounded-full border border-ink-700 bg-ink-900/90 p-1.5 shadow-lg backdrop-blur">
      <span className="hidden px-2 font-mono text-xs text-ink-300 sm:inline">Tema</span>
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => setTheme(t.id)}
          title={t.label}
          aria-label={`Tema ${t.label}`}
          aria-pressed={theme === t.id}
          className={`h-8 w-8 rounded-full p-0.5 transition ${
            theme === t.id ? 'ring-2 ring-accent' : 'opacity-70 hover:opacity-100'
          }`}
        >
          <span
            className="block h-full w-full rounded-full"
            style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }}
          />
        </button>
      ))}
    </div>
  )
}
