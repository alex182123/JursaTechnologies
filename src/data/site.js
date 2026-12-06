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

// Frase que se escribe sola, letra por letra, en el título del hero.
export const heroPhrase = 'crecer tu negocio'

// Paletas disponibles (ver src/index.css). "swatch" = colores de la muestra en el selector.
export const themes = [
  { id: 'original', label: 'Original', swatch: ['#0b0f14', '#c6f432'] },
  { id: 'azul', label: 'Azul', swatch: ['#0a1226', '#4f8cff'] },
]

// Clientes que aparecen en la cinta de logos.
// logo: ruta dentro de public/ (ej. 'clientes/mi-cliente.png'). Sin logo se muestra un espacio de ejemplo.
// La tarjeta toma sola el color del contorno del logo. bg (opcional) fija el color a mano, ej. bg: '#2b1a24'.
export const clients = [
  { name: 'Aroma Brumoso', logo: 'clientes/aroma-brumoso.png' },
  { name: 'Aromas Tiquicia', logo: 'clientes/aromas-tiquicia.png' },
  { name: 'Tu marca aquí' },
]
