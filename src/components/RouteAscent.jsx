import { useMemo, useRef, useState } from 'react'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { altitude, formatAlt } from '../lib/altitude'
import { gsap, ScrollTrigger, CINE } from '../lib/gsap'
import { useLang } from '../lib/i18n'
import { isBypassingRoute, scrollToTarget } from '../lib/scroll'
import { buildRoute, PEAK, ridgePath, starField, WORLD } from '../lib/trail'
import { useMotion } from '../hooks/useMotion'
import Camp from './Camp'
import MountainScene from './MountainScene'
import PerseidShower from './PerseidShower'
import ShootingStars from './ShootingStars'
import Summit from './Summit'

gsap.registerPlugin(MotionPathPlugin)

// Smooth cinematic pacing: starts pulled back on the full mountain (echoing
// the Hero), glides seamlessly down into Base Camp, climbs camp by camp, and
// pulls back out at the Summit to frame the full route.
const APPROACH = 0.85
const LEG = 1
const HOLD_BASE = 0.35
const HOLD = 0.42
const ZOOM = 0.9
const OUTRO = 0.5
const VH_PER_UNIT = 0.27
const BREATH = 0.045
const FOCUS = { x: 0.39, y: 0.58 }
const CLOUD_DEPTH = 1.28
const LABEL_ROOM = 340

const RIDGES = [
  { id: 'far', d: ridgePath(3, { base: 400, amp: 150, steps: 24 }), fill: 'var(--ridge-far)', y: 15, x: -1.5 },
  { id: 'mid', d: ridgePath(11, { base: 510, amp: 185, steps: 24 }), fill: 'var(--ridge-mid)', y: 27, x: -3 },
  { id: 'near', d: ridgePath(23, { base: 640, amp: 205, steps: 24 }), fill: 'var(--ridge-near)', y: 44, x: -4.8 },
]
const PUFFS = [
  [-24, -6, 22, 10],
  [-10, -9, 21, 12],
  [3, -6, 23, 10],
  [-17, -1, 31, 8],
  [8, 0, 19, 7],
]
const FORE = ridgePath(41, { base: 900, amp: 185, steps: 18 })
const STARS = [starField(5, 35), starField(17, 45), starField(29, 55)]

const StepArrow = ({ flip }) => (
  <svg
    viewBox="0 0 24 24"
    className={`h-3.5 w-3.5 ${flip ? 'rotate-180' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

// Desktop route: pinned scroll-driven climb with instant feel, zero SVG mask
// overhead, no auto-snap fight, and quick-jump controls on the altitude scale.
export default function RouteAscent({ camps, onOpenCabin }) {
  const { t, lang, pick } = useLang()
  const root = useRef(null)
  const goTo = useRef(() => {})
  const [activeIdx, setActiveIdx] = useState(0)
  const route = useMemo(() => buildRoute(camps), [camps])
  const n = camps.length
  const span = route.max - route.min

  useMotion(
    (mm) => {
      mm.add(CINE, () => {
        const q = gsap.utils.selector(root)
        const one = (s) => q(s)[0]
        const stage = one('[data-stage]')
        const world = one('[data-world]')
        const cloudLayer = one('[data-clouds]')
        const cloudEls = q('[data-cloud]')
        const climber = one('[data-climber]')
        const pointer = one('[data-pointer]')
        const legEls = q('[data-leg]')
        const flags = q('[data-flag]')
        const cards = q('[data-card]')
        const marks = q('[data-mark]')
        const { points, legs, clouds } = route
        const clamp = gsap.utils.clamp
        const climbEase = gsap.parseEase('sine.inOut')

        const arrive = [APPROACH]
        let cursor = APPROACH + HOLD_BASE
        for (let i = 1; i < n; i++) {
          arrive[i] = cursor + LEG
          cursor = arrive[i] + (i < n - 1 ? HOLD : 0)
        }
        const top = arrive[n - 1]
        const zoomAt = top + 0.08
        const total = zoomAt + ZOOM + OUTRO

        let vw = 0
        let vh = 0
        let unit = 1
        let zoomOut = 1
        let inView = false
        let ready = false
        let active = -1
        const planted = camps.map(() => false)
        const intro = { k: 1 } // 1 = far mountain establishing shot, 0 = zoomed in on Base Camp
        const cam = { k: 0 } // 0 = climbing close-up, 1 = summit zoom-out over full route

        const cameraAt = (cx, cy, s) => [
          clamp(vw - WORLD.w * s, 0, FOCUS.x * vw - cx * s),
          clamp(vh - WORLD.h * s, 0, FOCUS.y * vh - cy * s),
        ]

        gsap.set(climber, { x: points[0].x, y: points[0].y })
        flags.forEach((flag, i) => gsap.set(flag, { svgOrigin: `${points[i].x} ${points[i].y}`, scale: 0 }))

        let jumping = false
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          onUpdate: () => ready && render(),
          scrollTrigger: {
            trigger: stage.parentElement,
            pin: true,
            start: 'top top',
            end: () => `+=${Math.round(total * window.innerHeight * VH_PER_UNIT)}`,
            scrub: 0.16,
            invalidateOnRefresh: true,
            // When scrolling back UP from Mochila/Sobre mí/CV, skip the long reverse
            // mountain crawl and reset cleanly to Base Camp so one flick up reaches Inicio.
            onEnterBack: (self) => {
              if (jumping || isBypassingRoute()) return
              jumping = true
              const resetTo = Math.max(0, self.start - 2)
              window.scrollTo({ top: resetTo, behavior: 'instant' })
              tl.progress(0)
              altitude.set(camps[0].altitude, false)
              ScrollTrigger.update()
              requestAnimationFrame(() => {
                jumping = false
              })
            },
          },
        })
        const st = tl.scrollTrigger

        // Opening approach: glide seamlessly from the far mountain view down to Base Camp
        tl.to(intro, { k: 0, duration: APPROACH, ease: 'power2.inOut' }, 0)

        // Climber follows each leg while the leg stroke reveals in exact lockstep (attr avoids px unit mismatch)
        for (let i = 1; i < n; i++) {
          const at = arrive[i] - LEG
          tl.to(climber, { motionPath: { path: legs[i - 1] }, duration: LEG, ease: 'sine.inOut' }, at)
          tl.fromTo(
            legEls[i - 1],
            { attr: { 'stroke-dashoffset': 100 } },
            { attr: { 'stroke-dashoffset': 0 }, duration: LEG, ease: 'sine.inOut' },
            at,
          )
        }

        // Summit reveal: clouds part and camera pulls back over the whole route
        const partAt = Math.max(0, top - LEG * 0.4)
        const partFor = top - partAt + ZOOM * 0.65
        tl.to(one('[data-bank="left"]'), { x: -580, opacity: 0.08, duration: partFor, ease: 'power1.inOut' }, partAt)
        tl.to(one('[data-bank="right"]'), { x: 580, opacity: 0.08, duration: partFor, ease: 'power1.inOut' }, partAt)
        tl.to(cloudLayer, { opacity: 0, duration: ZOOM * 0.55 }, zoomAt)
        tl.to(cam, { k: 1, duration: ZOOM, ease: 'power2.inOut' }, zoomAt)
        tl.to(one('[data-glow]'), { opacity: 1, duration: total * 0.35 }, total * 0.65)

        RIDGES.forEach((ridge) => {
          tl.to(one(`[data-ridge="${ridge.id}"]`), { yPercent: ridge.y, xPercent: ridge.x, duration: total }, 0)
        })
        tl.to(one('[data-ridge="fore"]'), { yPercent: 65, xPercent: -6, duration: LEG * 1.4 }, APPROACH * 0.4)
        tl.fromTo(one('[data-star-group="1"]'), { opacity: 0 }, { opacity: 1, duration: total * 0.4 }, total * 0.14)
        tl.fromTo(one('[data-star-group="2"]'), { opacity: 0 }, { opacity: 1, duration: total * 0.45 }, total * 0.44)
        tl.to(one('[data-hint]'), { opacity: 0, duration: 0.25 }, APPROACH * 0.45)
        tl.set({}, {}, total)

        function altitudeAt(time) {
          if (time <= arrive[0]) return camps[0].altitude
          if (time >= top) return camps[n - 1].altitude
          for (let i = 1; i < n; i++) {
            if (time < arrive[i]) {
              const p = clamp(0, 1, (time - (arrive[i] - LEG)) / LEG)
              return gsap.utils.interpolate(camps[i - 1].altitude, camps[i].altitude, climbEase(p))
            }
          }
          return camps[n - 1].altitude
        }

        function breathAt(time) {
          for (let i = 1; i < n; i++) {
            const from = arrive[i] - LEG
            if (time >= from && time < arrive[i]) return 1 + BREATH - BREATH * 2 * Math.sin(Math.PI * ((time - from) / LEG))
          }
          return 1 + BREATH
        }

        function activeAt(time) {
          if (!inView || time < APPROACH * 0.45) return -1
          for (let i = n - 1; i >= 1; i--) {
            if (time >= arrive[i] - LEG * 0.45) return i
          }
          return 0
        }

        function setActive(i) {
          if (i === active) return
          const prev = active
          active = i
          if (prev >= 0) cards[prev].classList.remove('is-active')
          if (i >= 0) {
            cards[i].classList.add('is-active')
            setActiveIdx(i)
          }
          marks.forEach((mark, m) => mark.setAttribute('aria-current', m === i ? 'true' : 'false'))
        }

        function setFlag(i, on) {
          if (planted[i] === on) return
          planted[i] = on
          const summit = i === n - 1
          gsap.to(flags[i], {
            scale: on ? 1 : 0,
            duration: on ? (summit ? 0.9 : 0.55) : 0.2,
            ease: on ? (summit ? 'back.out(2.8)' : 'back.out(2)') : 'power2.in',
            overwrite: true,
          })
        }

        function render() {
          const time = tl.time()
          // Wide establishing shot at entry (intro.k: 1 -> 0) and at Summit (cam.k: 0 -> 1)
          const wide = Math.max(intro.k, cam.k)
          const breath = gsap.utils.interpolate(breathAt(time), 1, wide)
          const zoom = (1 + (zoomOut - 1) * wide) * breath
          const s = unit * zoom
          let [tx, ty] = cameraAt(gsap.getProperty(climber, 'x'), gsap.getProperty(climber, 'y'), s)
          // Opening wide shot centers the whole mountain; summit wide shot frames it left of the Summit card
          const wideX =
            intro.k >= cam.k
              ? vw * 0.5 - (PEAK.x - 160) * s
              : vw * 0.095 - (route.left - LABEL_ROOM) * s
          const wideY = vh * 0.52 - route.middle * s
          tx += (wideX - tx) * wide
          ty += (wideY - ty) * wide
          world.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${zoom})`
          cloudLayer.style.transform = `translate3d(${tx * CLOUD_DEPTH}px,${ty * CLOUD_DEPTH}px,0) scale(${zoom})`

          const alt = altitudeAt(time)
          pointer.style.transform = `translateY(${-(span ? (alt - route.min) / span : 1) * 100}%)`
          if (st.isActive || time > 0.001) altitude.set(alt, time >= top - 0.001)

          for (let i = 0; i < n; i++) setFlag(i, inView && time >= arrive[i] - 0.03)
          setActive(activeAt(time))
        }

        function measure() {
          vw = stage.clientWidth
          vh = stage.clientHeight
          unit = Math.max(vw / 1250, vh / 860)
          const routeW = PEAK.x + 160 - (route.left - LABEL_ROOM)
          const routeH = route.bottom - PEAK.y + 260
          zoomOut = Math.min((vw * 0.45) / routeW, (vh * 0.82) / routeH) / unit
          world.style.width = `${WORLD.w * unit}px`
          world.style.height = `${WORLD.h * unit}px`
          cloudEls.forEach((el, i) => {
            const a = clouds[i]
            const [tx, ty] = cameraAt(a.x, a.y, unit)
            el.style.left = `${a.x * unit + (1 - CLOUD_DEPTH) * tx}px`
            el.style.top = `${a.y * unit + (1 - CLOUD_DEPTH) * ty}px`
          })
          render()
        }

        ready = true
        measure()
        const resize = new ResizeObserver(measure)
        resize.observe(stage)

        ScrollTrigger.create({
          trigger: root.current,
          start: 'top 62%',
          end: 'bottom 30%',
          onToggle: (self) => {
            inView = self.isActive
            render()
          },
        })

        goTo.current = (i) => {
          const idx = Math.max(0, Math.min(n - 1, i))
          const time = idx === 0 ? arrive[0] + HOLD_BASE * 0.5 : idx === n - 1 ? total - OUTRO * 0.5 : arrive[idx] + HOLD * 0.5
          scrollToTarget(st.start + (time / total) * (st.end - st.start))
        }

        return () => {
          resize.disconnect()
          goTo.current = () => {}
        }
      })
    },
    root,
    [route],
  )

  return (
    <div ref={root}>
      <div className="-mt-[7px] p-[7px]">
        <div data-stage className="relative h-[calc(100svh-14px)] overflow-hidden rounded-[20px] bg-surface">
          {/* Scene */}
          <div className="absolute inset-0">
            <div aria-hidden="true" className="sky pointer-events-none absolute inset-0" />
            <svg
              aria-hidden="true"
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              style={{ opacity: 'var(--star-opacity)' }}
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {STARS.map((group, g) => (
                <g key={g} data-star-group={g} fill="var(--snow)" className={g === 1 ? 'star-shimmer' : undefined}>
                  {group.map((s, i) => (
                    <circle key={i} cx={s.x} cy={s.y} r={s.r} fillOpacity={s.o} />
                  ))}
                </g>
              ))}
            </svg>
            <ShootingStars maxY={52} />
            <PerseidShower />
            <div aria-hidden="true" data-glow className="summit-glow pointer-events-none absolute inset-0 opacity-0" />
            {RIDGES.map((ridge) => (
              <svg
                key={ridge.id}
                aria-hidden="true"
                data-ridge={ridge.id}
                viewBox="0 0 1600 900"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 top-0 h-full w-[112%] will-change-transform"
              >
                <path d={ridge.d} fill={ridge.fill} />
              </svg>
            ))}
            <div data-world className="absolute left-0 top-0 origin-top-left will-change-transform">
              <MountainScene route={route} camps={camps} onOpenCabin={onOpenCabin} />
            </div>
            <div aria-hidden="true" data-clouds className="pointer-events-none absolute left-0 top-0 origin-top-left will-change-transform">
              {route.clouds.map((_, i) => (
                <div key={i} data-cloud className="absolute">
                  {PUFFS.map(([left, top, w, h], p) => (
                    <span
                      key={p}
                      className="cloud"
                      style={{ left: `${left}vw`, top: `${top}vw`, width: `${w}vw`, height: `${h}vw` }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <svg
              aria-hidden="true"
              data-ridge="fore"
              viewBox="0 0 1600 900"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-0 h-full w-[116%] will-change-transform"
            >
              <path d={FORE} fill="var(--ridge-fore)" />
            </svg>
            <div aria-hidden="true" className="grade" />
          </div>

          {/* Section title (spaced below top-left Easter Eggs pill) */}
          <div className="absolute left-8 top-[4.75rem] max-w-[17rem]">
            <h2 className="display t-4">{t.route.title}</h2>
            <p className="mt-2.5 text-[13px] leading-relaxed text-cream/70">{t.route.lead}</p>
          </div>

          {/* Altitude scale: every camp, click to jump */}
          <nav aria-label={t.route.scale} className="absolute bottom-[16%] left-8 top-[35%] w-px bg-cream/20">
            {camps.map((camp, i) => (
              <button
                key={camp.id}
                type="button"
                data-mark
                aria-current="false"
                aria-label={`${t.route.goTo} ${pick(camp.camp)}, ${formatAlt(camp.altitude, lang)} m`}
                onClick={() => goTo.current(i)}
                style={{ bottom: `${(span ? (camp.altitude - route.min) / span : 1) * 100}%` }}
                className="group absolute left-0 flex -translate-x-[4px] translate-y-1/2 items-center gap-3 py-1 pr-2"
              >
                <span className="block h-[9px] w-[9px] rounded-full border border-cream/60 bg-frame transition-colors duration-200 group-hover:bg-cream group-aria-[current=true]:border-ochre group-aria-[current=true]:bg-ochre" />
                <span className="text-[10px] font-medium tracking-[0.2em] tabular-nums text-cream/45 transition-colors duration-200 group-hover:text-cream group-aria-[current=true]:text-cream">
                  {formatAlt(camp.altitude, lang)}
                </span>
              </button>
            ))}
            <span data-pointer aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-[18px] w-3">
              <span className="absolute bottom-0 left-0 h-[2px] w-3 translate-y-1/2 bg-ochre" />
            </span>
          </nav>

          {/* Optional quick step controls at bottom-left for click navigation */}
          <div className="absolute bottom-6 left-8 flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo.current(activeIdx - 1)}
              disabled={activeIdx <= 0}
              aria-label={t.route.prev}
              className="grid h-8 w-8 place-items-center rounded-full border border-cream/20 bg-frame/70 text-cream transition-colors hover:border-cream/50 disabled:opacity-30"
            >
              <StepArrow flip />
            </button>
            <span className="eyebrow min-w-[3rem] text-center tabular-nums">
              {activeIdx + 1} / {n}
            </span>
            <button
              type="button"
              onClick={() => goTo.current(activeIdx + 1)}
              disabled={activeIdx >= n - 1}
              aria-label={t.route.next}
              className="grid h-8 w-8 place-items-center rounded-full bg-cream text-ink transition-opacity hover:opacity-90 disabled:opacity-30"
            >
              <StepArrow />
            </button>
          </div>

          <p data-hint className="eyebrow absolute bottom-7 left-1/2 -translate-x-1/2">
            {t.route.hint} <span className="text-ochre">↓</span>
          </p>

          {/* Camp cards: one at a time, crisp CSS transition */}
          <ol className="pointer-events-none absolute bottom-[4%] right-[4%] top-[8%] grid w-[min(31rem,39vw)] grid-cols-1 items-center">
            {camps.slice(0, -1).map((camp, i) => (
              <li key={camp.id} data-card onFocus={() => goTo.current(i)} className="ascent-card [grid-area:1/1]">
                <Camp camp={camp} idPrefix="ascent" />
              </li>
            ))}
            <li
              data-card
              onFocus={() => goTo.current(n - 1)}
              className="ascent-card w-[min(38rem,43vw)] justify-self-end [grid-area:1/1]"
            >
              <Summit camp={camps[n - 1]} idPrefix="ascent" />
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}
