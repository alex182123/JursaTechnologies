// Contenido editable del sitio. Cambia aquí los datos sin tocar los componentes.
// TODO: reemplazar los datos de contacto de ejemplo por los reales.

export const contact = {
  email: 'contacto@jursatechnologies.com',
  whatsapp: '50600000000', // formato internacional sin "+" ni espacios
  location: 'Costa Rica',
}

export const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#contacto', label: 'Contacto' },
]

export const services = [
  {
    code: '01',
    title: 'Páginas y sitios web',
    description:
      'Landing pages, sitios corporativos y portafolios rápidos, adaptables a móvil y listos para posicionarse.',
  },
  {
    code: '02',
    title: 'Aplicaciones a la medida',
    description:
      'Sistemas web para gestionar inventario, citas, clientes o lo que tu negocio necesite automatizar.',
  },
  {
    code: '03',
    title: 'Integraciones y automatización',
    description:
      'Conectamos tus herramientas (pagos, correo, hojas de cálculo, APIs) para ahorrar horas de trabajo manual.',
  },
  {
    code: '04',
    title: 'Soporte y mantenimiento',
    description:
      'Acompañamiento continuo: actualizaciones, mejoras y respaldo técnico para que nada se detenga.',
  },
]

export const steps = [
  { title: 'Conversamos', description: 'Entendemos tu idea, objetivos y presupuesto.' },
  { title: 'Cotizamos', description: 'Recibes una propuesta clara con alcance y tiempos.' },
  { title: 'Construimos', description: 'Desarrollamos con avances visibles y tu retroalimentación.' },
  { title: 'Lanzamos', description: 'Publicamos, capacitamos y quedamos para soporte.' },
]

// Datos del hero. Si "count" existe, el número sube animado hasta ese valor.
export const stats = [
  { count: 100, suffix: '%', label: 'Proyectos a la medida' },
  { count: 24, suffix: 'h', label: 'Tiempo de respuesta' },
  { value: '1:1', label: 'Atención directa' },
]

// Frases que se escriben y borran solas en el título del hero.
export const heroPhrases = ['crecer tu negocio', 'automatizar procesos', 'destacar en línea', 'vender más online']

// Paletas disponibles (ver src/index.css). "swatch" = colores de la muestra en el selector.
export const themes = [
  { id: 'original', label: 'Original', swatch: ['#0b0f14', '#c6f432'] },
  { id: 'azul', label: 'Azul', swatch: ['#0a1226', '#4f8cff'] },
]

// VISTA PREVIA de la sección Clientes: datos de ejemplo, reemplazar por clientes reales.
export const clients = ['Cliente 01', 'Cliente 02', 'Cliente 03', 'Cliente 04', 'Cliente 05', 'Cliente 06']

export const testimonials = [
  {
    quote: 'Aquí irá el comentario de un cliente sobre su experiencia trabajando con Jursa Technologies.',
    author: 'Nombre del cliente',
    role: 'Cargo · Empresa',
  },
  {
    quote: 'Espacio para un testimonio real: qué problema se resolvió y qué resultado obtuvo.',
    author: 'Otro cliente',
    role: 'Cargo · Empresa',
  },
  {
    quote: 'Un tercer testimonio para mostrar confianza y resultados a nuevos clientes.',
    author: 'Tercer cliente',
    role: 'Cargo · Empresa',
  },
]
