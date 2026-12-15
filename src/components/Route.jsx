import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { camps } from '../data/portfolio'
import { onEggAction, unlockEgg } from '../lib/eggs'
import { CINE, ScrollTrigger } from '../lib/gsap'
import { useMediaQuery } from '../hooks/useMediaQuery'
import RouteTrail from './RouteTrail'

const RouteAscent = lazy(() => import('./RouteAscent'))
const CabinModal = lazy(() => import('./CabinModal'))

// Mount ONLY the active layout: desktop gets the lazy-loaded pinned scroll
// ascent (with MotionPathPlugin); mobile & reduced-motion never download or
// render the heavy 3000×1500 mountain scene.
export default function Route() {
  const isCine = useMediaQuery(CINE)
  const [cabinOpen, setCabinOpen] = useState(false)

  const openCabin = useCallback(() => {
    unlockEgg('cabin')
    setCabinOpen(true)
  }, [])

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [isCine])

  useEffect(() => {
    return onEggAction((type) => {
      if (type === 'open-cabin') openCabin()
    })
  }, [openCabin])

  return (
    <section id="ruta">
      {isCine ? (
        <Suspense fallback={<div className="m-[7px] h-[calc(100svh-14px)] rounded-[20px] bg-surface" />}>
          <RouteAscent camps={camps} onOpenCabin={openCabin} />
        </Suspense>
      ) : (
        <RouteTrail camps={camps} onOpenCabin={openCabin} />
      )}
      {cabinOpen && (
        <Suspense fallback={null}>
          <CabinModal onClose={() => setCabinOpen(false)} />
        </Suspense>
      )}
    </section>
  )
}
