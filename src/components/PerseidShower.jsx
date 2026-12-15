import { useEffect, useRef, useState } from 'react'
import { onEggAction, unlockEgg } from '../lib/eggs'

// Abundant parallel Perseid meteors — all streaking in the SAME radiant direction (23°–25°).
const METEORS = [
  // Wave 1
  { left: -6, top: 6, angle: 24, len: 195, delay: 0, dur: 1050 },
  { left: 16, top: 3, angle: 24, len: 230, delay: 90, dur: 1120 },
  { left: 42, top: 8, angle: 23, len: 185, delay: 170, dur: 980 },
  { left: 66, top: 4, angle: 25, len: 215, delay: 250, dur: 1080 },
  { left: 4, top: 24, angle: 24, len: 170, delay: 320, dur: 960 },
  { left: 28, top: 18, angle: 23, len: 245, delay: 400, dur: 1160 },
  { left: 54, top: 16, angle: 24, len: 200, delay: 480, dur: 1040 },
  // Wave 2
  { left: -8, top: 38, angle: 23, len: 190, delay: 620, dur: 1020 },
  { left: 20, top: 32, angle: 24, len: 220, delay: 700, dur: 1100 },
  { left: 74, top: 14, angle: 24, len: 180, delay: 780, dur: 980 },
  { left: 46, top: 28, angle: 25, len: 235, delay: 860, dur: 1140 },
  { left: 8, top: 12, angle: 24, len: 210, delay: 940, dur: 1060 },
  { left: 62, top: 34, angle: 23, len: 175, delay: 1030, dur: 960 },
  { left: 34, top: 6, angle: 24, len: 250, delay: 1120, dur: 1180 },
  // Wave 3 (peak storm)
  { left: -4, top: 50, angle: 23, len: 185, delay: 1300, dur: 1020 },
  { left: 24, top: 44, angle: 24, len: 210, delay: 1390, dur: 1080 },
  { left: 50, top: 10, angle: 24, len: 240, delay: 1480, dur: 1150 },
  { left: 78, top: 26, angle: 25, len: 180, delay: 1570, dur: 980 },
  { left: 12, top: 34, angle: 24, len: 225, delay: 1660, dur: 1100 },
  { left: 68, top: 8, angle: 23, len: 205, delay: 1750, dur: 1040 },
  { left: 38, top: 46, angle: 24, len: 190, delay: 1850, dur: 1000 },
  // Wave 4 (long trailing shower behind the banner plane)
  { left: 6, top: 18, angle: 24, len: 220, delay: 2080, dur: 1100 },
  { left: 30, top: 24, angle: 23, len: 200, delay: 2260, dur: 1040 },
  { left: 56, top: 20, angle: 24, len: 235, delay: 2460, dur: 1140 },
  { left: 16, top: 46, angle: 24, len: 185, delay: 2680, dur: 1000 },
  { left: 44, top: 6, angle: 25, len: 245, delay: 2920, dur: 1180 },
  { left: 72, top: 20, angle: 24, len: 195, delay: 3180, dur: 1040 },
  { left: 22, top: 14, angle: 23, len: 215, delay: 3460, dur: 1080 },
]

// Track how many background-sky instances are currently visible so the fallback
// layer in App.jsx only activates when the user is in a non-sky section (e.g. Mochila/CV).
let visibleSkyCount = 0

function SuitoBannerPlane() {
  return (
    <div className="perseid-plane-track">
      <div className="perseid-plane-bob">
        <svg viewBox="0 0 370 78" className="perseid-plane-svg" fill="none">
          {/* Tow ropes */}
          <path d="M236 33L276 41M236 53L276 41" stroke="var(--cream)" strokeOpacity="0.6" strokeWidth="1.2" />

          {/* Clean Wii / Island Flyover-style aerial banner: SUITO */}
          <g className="perseid-banner">
            <path
              d="M16 24H234V60H16L26 42L16 24Z"
              fill="#f3f4f0"
              stroke="var(--moss)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M23 29H229M23 55H229" stroke="var(--moss-text)" strokeOpacity="0.32" strokeWidth="1.2" />
            <path d="M234 22V62" stroke="var(--cream)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="234" cy="22" r="2" fill="var(--moss-text)" />
            <circle cx="234" cy="62" r="2" fill="var(--moss-text)" />
            <text
              x="130"
              y="50.5"
              textAnchor="middle"
              fill="#123b17"
              fontFamily="Archivo, 'Trebuchet MS', ui-sans-serif, system-ui, sans-serif"
              fontWeight="900"
              fontSize="25"
              letterSpacing="0.2em"
            >
              SUITO
            </text>
          </g>

          {/* Compact biplane piloted by a little stick-figure monigote (scaled to the mountain) */}
          <g transform="translate(274 16) scale(0.76)">
            {/* Tail fin */}
            <path d="M6 32L14 14H24L22 32Z" fill="var(--moss-text)" />
            <path d="M2 31H24" stroke="var(--cream)" strokeWidth="2.4" strokeLinecap="round" />

            {/* Stick-figure pilot (monigote) in open cockpit + streaming green scarf */}
            <path
              d="M52 24C44 22 39 26 32 23"
              stroke="var(--moss-text)"
              strokeWidth="2.4"
              strokeLinecap="round"
              className="perseid-scarf"
            />
            <circle cx="56" cy="18" r="5" fill="var(--cream)" />
            <rect x="57.5" y="16.2" width="4.4" height="2.4" rx="1" fill="var(--moss)" />
            <path d="M56 23V31M56 26L64 29" stroke="var(--cream)" strokeWidth="2" strokeLinecap="round" />

            {/* Fuselage */}
            <path
              d="M12 31C30 27 64 26 98 30C106 31 110 34 110 38C110 42 104 45 94 46C62 47 32 43 12 38Z"
              fill="var(--cream)"
            />
            {/* Cockpit cutout */}
            <path d="M48 28H68C67 33 63 35 58 35C52 35 49 33 48 28Z" fill="var(--frame)" />
            {/* Green racing stripe */}
            <path d="M18 36H104" stroke="var(--moss)" strokeWidth="2.8" strokeLinecap="round" />

            {/* Wings & struts */}
            <path d="M44 10H88" stroke="var(--moss-text)" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M54 12V28M78 12V29" stroke="var(--cream)" strokeOpacity="0.8" strokeWidth="1.6" />
            <path d="M48 44H86" stroke="var(--moss-text)" strokeWidth="3.2" strokeLinecap="round" />

            {/* Landing gear */}
            <path d="M68 45L64 56M80 45L83 56" stroke="var(--cream)" strokeOpacity="0.75" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="64" cy="58" r="3.4" fill="var(--frame)" stroke="var(--cream)" strokeWidth="1.7" />
            <circle cx="83" cy="58" r="3.4" fill="var(--frame)" stroke="var(--cream)" strokeWidth="1.7" />

            {/* Nose spinner + spinning propeller */}
            <circle cx="112" cy="38" r="2.8" fill="var(--moss-text)" />
            <line
              x1="115"
              y1="23"
              x2="115"
              y2="53"
              stroke="var(--cream)"
              strokeOpacity="0.9"
              strokeWidth="2.6"
              strokeLinecap="round"
              className="perseid-prop"
            />
          </g>
        </svg>
      </div>
    </div>
  )
}

// On-demand Perseids shower + SUITO banner plane:
// - Placed inside starry skies (HeroScene, RouteAscent, Contact) strictly BEHIND the mountains.
// - Fallback instance in App.jsx only triggers if no starry sky is currently visible.
export default function PerseidShower({ fallback = false }) {
  const hostRef = useRef(null)
  const visibleRef = useRef(false)
  const [burstId, setBurstId] = useState(0)

  useEffect(() => {
    if (fallback) return
    const el = hostRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      visibleRef.current = true
      visibleSkyCount += 1
      return () => {
        visibleRef.current = false
        visibleSkyCount = Math.max(0, visibleSkyCount - 1)
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        const next = entry.isIntersecting
        if (next === visibleRef.current) return
        visibleRef.current = next
        visibleSkyCount = Math.max(0, visibleSkyCount + (next ? 1 : -1))
      },
      { threshold: 0.05 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (visibleRef.current) {
        visibleRef.current = false
        visibleSkyCount = Math.max(0, visibleSkyCount - 1)
      }
    }
  }, [fallback])

  useEffect(() => {
    let timer = null
    return onEggAction((type) => {
      if (type !== 'trigger-perseids') return
      unlockEgg('perseids')
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const shouldPlay = fallback ? visibleSkyCount === 0 : visibleRef.current
      if (!shouldPlay) return

      setBurstId((n) => n + 1)
      clearTimeout(timer)
      timer = window.setTimeout(() => setBurstId(0), 13400)
    })
  }, [fallback])

  return (
    <div
      ref={hostRef}
      className={fallback ? 'perseid-layer perseid-layer--fallback' : 'perseid-layer'}
      aria-hidden="true"
    >
      {burstId > 0 && (
        <div key={burstId} className="absolute inset-0">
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
          <SuitoBannerPlane />
        </div>
      )}
    </div>
  )
}
