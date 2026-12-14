import { lazy, Suspense, useEffect } from 'react'
import { camps } from '../data/portfolio'
import { CINE, ScrollTrigger } from '../lib/gsap'
import { useMediaQuery } from '../hooks/useMediaQuery'
import RouteTrail from './RouteTrail'

const RouteAscent = lazy(() => import('./RouteAscent'))

// Mount ONLY the active layout: desktop gets the lazy-loaded pinned scroll
// ascent (with MotionPathPlugin); mobile & reduced-motion never download or
// render the heavy 3000×1500 mountain scene.
export default function Route() {
  const isCine = useMediaQuery(CINE)

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [isCine])

  return (
    <section id="ruta">
      {isCine ? (
        <Suspense fallback={<div className="m-[7px] h-[calc(100svh-14px)] rounded-[20px] bg-surface" />}>
          <RouteAscent camps={camps} />
        </Suspense>
      ) : (
        <RouteTrail camps={camps} />
      )}
    </section>
  )
}
