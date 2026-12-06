import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Devuelve [ref, inView]. inView pasa a true la primera vez que el elemento entra en pantalla.
export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

// Cuenta de 0 a target (con desaceleración) cuando start es true.
export function useCountUp(target, start, duration = 1400) {
  const [value, setValue] = useState(0)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (!start || reduced) return
    let frame
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, start, duration, reduced])

  // Sin animación: muestra el valor final directo.
  return reduced && start ? target : value
}

// Escribe la frase letra por letra una sola vez, después de startMs.
export function useTypewriter(phrase, { startMs = 0, typeMs = 75 } = {}) {
  const [length, setLength] = useState(0)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced || length >= phrase.length) return
    const timeout = setTimeout(() => setLength((n) => n + 1), length === 0 ? startMs : typeMs)
    return () => clearTimeout(timeout)
  }, [length, phrase, startMs, typeMs, reduced])

  // Sin animación: muestra la frase completa directo.
  return reduced ? phrase : phrase.slice(0, length)
}

// Progreso de scroll de la página, de 0 a 1.
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}
