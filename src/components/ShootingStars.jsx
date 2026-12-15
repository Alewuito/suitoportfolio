import { useEffect, useRef } from 'react'

const rand = (min, max) => min + Math.random() * (max - min)
const DEFAULT_FIRST_DELAY = [1800, 3800]
const DEFAULT_INTERVAL = [4200, 9500]

/**
 * Occasional green shooting star tucked into a starry night sky background.
 * Uses IntersectionObserver so it only schedules while its section is visible,
 * and animates a single reusable DOM node on the GPU compositor (transform + opacity).
 */
export default function ShootingStars({
  maxY = 50,
  firstDelay = DEFAULT_FIRST_DELAY,
  interval = DEFAULT_INTERVAL,
}) {
  const layerRef = useRef(null)
  const starRef = useRef(null)
  const [firstMin, firstMax] = firstDelay
  const [gapMin, gapMax] = interval

  useEffect(() => {
    const layer = layerRef.current
    const el = starRef.current
    if (!layer || !el || typeof el.animate !== 'function') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let timerId = null
    let anim = null
    let visible = false
    let disposed = false

    const stop = () => {
      clearTimeout(timerId)
      timerId = null
      anim?.cancel()
      anim = null
    }

    const schedule = (minMs, maxMs) => {
      if (disposed || !visible || document.hidden) return
      clearTimeout(timerId)
      timerId = window.setTimeout(launch, Math.round(rand(minMs, maxMs)))
    }

    const launch = () => {
      if (disposed || !visible || document.hidden) return

      if (document.documentElement.dataset.theme === 'light') {
        schedule(gapMin, gapMax)
        return
      }

      const fromLeft = Math.random() < 0.55
      const startX = fromLeft ? rand(6, 58) : rand(42, 94)
      const startY = rand(5, maxY)
      const angle = fromLeft ? rand(14, 34) : rand(146, 166)
      const length = Math.round(rand(85, 165))
      const distance = Math.round(rand(200, 390))
      const duration = Math.round(rand(650, 1050))

      el.style.left = `${startX.toFixed(1)}%`
      el.style.top = `${startY.toFixed(1)}%`
      el.style.width = `${length}px`

      anim?.cancel()
      anim = el.animate(
        [
          {
            transform: `rotate(${angle.toFixed(1)}deg) translate3d(0, 0, 0) scaleX(0.35)`,
            opacity: 0,
          },
          {
            transform: `rotate(${angle.toFixed(1)}deg) translate3d(${(distance * 0.16).toFixed(1)}px, 0, 0) scaleX(1)`,
            opacity: 0.9,
            offset: 0.16,
          },
          {
            transform: `rotate(${angle.toFixed(1)}deg) translate3d(${(distance * 0.72).toFixed(1)}px, 0, 0) scaleX(1.05)`,
            opacity: 0.65,
            offset: 0.72,
          },
          {
            transform: `rotate(${angle.toFixed(1)}deg) translate3d(${distance}px, 0, 0) scaleX(0.7)`,
            opacity: 0,
          },
        ],
        {
          duration,
          easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
          fill: 'none',
        },
      )

      anim.onfinish = () => {
        anim = null
        schedule(gapMin, gapMax)
      }
    }

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting
              if (visible) schedule(firstMin, firstMax)
              else stop()
            },
            { threshold: 0.05 },
          )
        : null

    if (io) {
      io.observe(layer)
    } else {
      visible = true
      schedule(firstMin, firstMax)
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else if (visible) schedule(firstMin, firstMax)
    }

    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      disposed = true
      stop()
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [maxY, firstMin, firstMax, gapMin, gapMax])

  return (
    <div ref={layerRef} className="shooting-star-layer" aria-hidden="true">
      <span ref={starRef} className="shooting-star" />
    </div>
  )
}
