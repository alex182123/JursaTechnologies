import { useState } from 'react'
import Logo from './Logo.jsx'
import { navLinks } from '../data/site.js'
import { useScrollProgress } from '../hooks/animation.js'

// Menú fijo arriba. Transparente al inicio; al bajar toma fondo, borde y sombra.
// En móvil (< md) los enlaces se ocultan y aparece un botón de hamburguesa.
export default function Navbar() {
  const [open, setOpen] = useState(false) // menú móvil abierto/cerrado
  const progress = useScrollProgress() // 0 = arriba, 1 = final de la página
  const scrolled = progress > 0.01

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur transition-all duration-300 ${
        scrolled || open ? 'border-ink-700/60 bg-ink-950/85 shadow-lg shadow-black/20' : 'border-transparent bg-transparent'
      }`}
    >
      {/* Barra de progreso de scroll */}
      <span
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-accent to-accent-2"
        style={{ width: `${progress * 100}%` }}
      />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />

        {/* Enlaces de escritorio: el subrayado (after:) crece de izquierda a derecha al pasar el mouse */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="relative text-sm text-ink-300 transition after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-ink-100 hover:after:scale-x-100">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition hover:-translate-y-0.5 hover:bg-accent-dim md:inline-block"
        >
          Cotizar proyecto
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-ink-300 md:hidden"
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable de móvil; se cierra al elegir un enlace */}
      {open && (
        <ul className="space-y-1 border-t border-ink-700/60 px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-ink-300 hover:text-ink-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
