// Lightweight native scrolling helper with clean bypass over pinned sections
// when jumping directly back to top ("Inicio" / "Volver arriba").
let bypassingRoute = false

export const isBypassingRoute = () => bypassingRoute

export function scrollToTarget(target, { offset = 0 } = {}) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let top = 0
  if (typeof target === 'number') {
    top = target
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    top = el ? el.getBoundingClientRect().top + window.scrollY : 0
  }
  const dest = Math.max(0, top + offset)

  // If jumping all the way to the top from below #ruta, skip past the pinned
  // ascent first so the browser doesn't have to crawl 2,100px backwards.
  if (dest === 0 && !reduce) {
    const ruta = document.getElementById('ruta')
    if (ruta) {
      const rutaTop = ruta.getBoundingClientRect().top + window.scrollY
      if (window.scrollY > rutaTop + window.innerHeight) {
        bypassingRoute = true
        window.scrollTo({ top: rutaTop, behavior: 'instant' })
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          setTimeout(() => {
            bypassingRoute = false
          }, 700)
        })
        return
      }
    }
  }

  window.scrollTo({ top: dest, behavior: reduce ? 'auto' : 'smooth' })
}
