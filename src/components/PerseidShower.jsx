import { useEffect, useState } from 'react'
import { onEggAction, unlockEgg } from '../lib/eggs'

// Abundant sky-filling meteor waves (zero runtime layout math, pure GPU CSS animations).
const METEORS = [
  // Wave 1 (opening burst across upper & mid sky)
  { left: 6, top: 6, angle: 24, len: 155, delay: 0, dur: 900 },
  { left: 26, top: 4, angle: 27, len: 185, delay: 110, dur: 980 },
  { left: 54, top: 9, angle: 22, len: 145, delay: 190, dur: 860 },
  { left: 78, top: 7, angle: 154, len: 170, delay: 260, dur: 940 },
  { left: 14, top: 24, angle: 25, len: 130, delay: 340, dur: 840 },
  { left: 90, top: 18, angle: 156, len: 150, delay: 420, dur: 920 },
  { left: 40, top: 16, angle: 23, len: 195, delay: 500, dur: 1020 },
  // Wave 2 (dense middle sweep)
  { left: 4, top: 40, angle: 21, len: 160, delay: 640, dur: 920 },
  { left: 64, top: 22, angle: 151, len: 175, delay: 720, dur: 960 },
  { left: 22, top: 12, angle: 28, len: 140, delay: 800, dur: 860 },
  { left: 48, top: 34, angle: 24, len: 180, delay: 890, dur: 980 },
  { left: 86, top: 36, angle: 155, len: 135, delay: 970, dur: 860 },
  { left: 32, top: 48, angle: 22, len: 165, delay: 1060, dur: 940 },
  { left: 70, top: 4, angle: 150, len: 205, delay: 1150, dur: 1040 },
  // Wave 3 (peak storm filling the whole sky)
  { left: 10, top: 56, angle: 20, len: 150, delay: 1320, dur: 900 },
  { left: 58, top: 46, angle: 153, len: 170, delay: 1410, dur: 940 },
  { left: 18, top: 8, angle: 26, len: 190, delay: 1500, dur: 1000 },
  { left: 82, top: 52, angle: 157, len: 145, delay: 1590, dur: 880 },
  { left: 44, top: 26, angle: 25, len: 160, delay: 1680, dur: 920 },
  { left: 94, top: 28, angle: 152, len: 175, delay: 1770, dur: 960 },
  { left: 28, top: 64, angle: 19, len: 135, delay: 1870, dur: 860 },
  // Wave 4 (trailing cascade)
  { left: 62, top: 14, angle: 149, len: 185, delay: 2040, dur: 980 },
  { left: 8, top: 30, angle: 24, len: 165, delay: 2180, dur: 920 },
  { left: 50, top: 58, angle: 22, len: 150, delay: 2320, dur: 900 },
  { left: 76, top: 42, angle: 155, len: 170, delay: 2480, dur: 940 },
  { left: 36, top: 10, angle: 27, len: 210, delay: 2660, dur: 1060 },
  { left: 88, top: 12, angle: 153, len: 155, delay: 2860, dur: 920 },
  { left: 16, top: 46, angle: 23, len: 175, delay: 3080, dur: 980 },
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
      timer = window.setTimeout(() => setBurstId(0), 4600)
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
