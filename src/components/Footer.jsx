import Logo from './Logo.jsx'

// Año actual para el copyright; se calcula una vez al cargar la página.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <Logo />
        <p className="text-sm text-ink-500">
          © {year} Jursa Technologies. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
