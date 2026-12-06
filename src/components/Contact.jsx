import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import { contact } from '../data/site.js'

// Opciones del selector "Tipo de proyecto".
const projectTypes = ['Página web', 'Aplicación a la medida', 'Automatización', 'Soporte', 'Otro']

const inputClass =
  'mt-2 w-full rounded-lg border border-ink-700 bg-ink-950 px-4 py-3 text-ink-100 placeholder:text-ink-500 focus:border-accent focus:outline-none'

// GitHub Pages es estático (sin backend): el formulario arma un correo prellenado.
// Para recibir envíos directos se puede conectar luego un servicio como Formspree o EmailJS.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: projectTypes[0], message: '' })

  // Actualiza el campo según su atributo "name" (name, email, type, message).
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Al enviar, abre el programa de correo del visitante con asunto y cuerpo ya escritos.
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = `Cotización: ${form.type} - ${form.name}`
    const body = `Nombre: ${form.name}\nCorreo: ${form.email}\nTipo de proyecto: ${form.type}\n\n${form.message}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  // Enlace de WhatsApp con un mensaje inicial prellenado.
  const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    'Hola Jursa Technologies, me gustaría cotizar un proyecto.',
  )}`

  return (
    <section id="contacto" className="scroll-mt-16 border-t border-ink-800 bg-ink-900 py-24">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionHeader tag="contacto" title="Cuéntanos tu idea">
            Escríbenos y te enviamos una cotización sin compromiso en menos de 24 horas.
          </SectionHeader>

          <Reveal as="dl" delay={300} className="mt-10 space-y-6">
            <div>
              <dt className="font-mono text-xs text-ink-500">CORREO</dt>
              <dd className="mt-1">
                <a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-ink-500">WHATSAPP</dt>
              <dd className="mt-1">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-accent">
                  Escríbenos directo
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-ink-500">UBICACIÓN</dt>
              <dd className="mt-1">{contact.location}</dd>
            </div>
          </Reveal>
        </div>

        <Reveal from="right" delay={150} className="lg:col-span-3">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-ink-700 bg-ink-950/50 p-8 transition duration-300 focus-within:border-accent/50">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm text-ink-300">
              Nombre
              <input name="name" required value={form.name} onChange={update} className={inputClass} placeholder="Tu nombre" />
            </label>
            <label className="block text-sm text-ink-300">
              Correo
              <input name="email" type="email" required value={form.email} onChange={update} className={inputClass} placeholder="tu@correo.com" />
            </label>
          </div>

          <label className="block text-sm text-ink-300">
            Tipo de proyecto
            <select name="type" value={form.type} onChange={update} className={inputClass}>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm text-ink-300">
            Mensaje
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={update}
              className={inputClass}
              placeholder="Cuéntanos qué necesitas, plazos y cualquier detalle útil."
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-accent px-6 py-3 font-medium text-ink-950 transition hover:-translate-y-0.5 hover:bg-accent-dim active:translate-y-0"
          >
            Enviar solicitud
          </button>
        </form>
        </Reveal>
      </div>
    </section>
  )
}
