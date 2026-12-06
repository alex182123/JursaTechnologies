import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Process from './components/Process.jsx'
import Clients from './components/Clients.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ThemeSwitcher from './components/ThemeSwitcher.jsx'

// Página única (one-page): las secciones se muestran en este orden.
// Para reordenar o quitar una sección, mueve o borra su línea aquí
// y su enlace en navLinks (src/data/site.js).
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </>
  )
}
