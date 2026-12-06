import { useInView } from '../hooks/animation.js'

// Envuelve contenido que aparece con animación al entrar en pantalla.
// from: 'up' | 'left' | 'right' | 'scale'. delay en milisegundos (útil para escalonar listas).
export default function Reveal({ as: Tag = 'div', from = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      data-from={from}
      style={{ '--delay': `${delay}ms`, ...style }}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
