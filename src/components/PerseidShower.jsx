import { useEffect, useState } from 'react'
import { onEggAction, unlockEgg } from '../lib/eggs'

// Pre-computed graceful trajectories for the meteor burst (zero runtime layout math).
const METEORS = [
  { left: 10, top: 8, angle: 24, len: 135, delay: 0, dur: 920 },
  { left: 32, top: 5, angle: 28, len: 165, delay: 220, dur: 980 },
  { left: 68, top: 10, angle: 152, len: 145, delay: 420, dur: 900 },
  { left: 20, top: 18, angle: 22, len: 120, delay: 700, dur: 860 },
  { left: 52, top: 6, angle: 26, len: 175, delay: 980, dur: 1040 },
  { left: 82, top: 15, angle: 156, len: 130, delay: 1260, dur: 880 },
  { left: 14, top: 28, angle: 20, len: 150, delay: 1550, dur: 940 },
  { left: 44, top: 12, angle: 25, len: 160, delay: 1840, dur: 960 },
  { left: 74, top: 22, angle: 150, len: 140, delay: 2100, dur: 920 },
]

// On-demand Perseids shower: mounts 0 DOM nodes when idle, runs purely on GPU CSS animations.
export default function PerseidShower() {
  const [burstId, setBurstId] = useState(0)

  useEffect(() => {
    let timer = null
    return onEggAction((type) => {
      if (type !== 'trigger-perseids') return
      unlockEgg('perseids')
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      setBurstId((n) => n + 1)
      clearTimeout(timer)
      timer = window.setTimeout(() => setBurstId(0), 3400)
    })
  }, [])

  if (!burstId) return null

  return (
    <div key={burstId} className="perseid-layer" aria-hidden="true">
      {METEORS.map((m, i) => (
        <span
          key={i}
          className="perseid-star"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.len}px`,
            '--p-angle': `${m.angle}deg`,
            animationDelay: `${m.delay}ms`,
            animationDuration: `${m.dur}ms`,
          }}
        />
      ))}
    </div>
  )
}
