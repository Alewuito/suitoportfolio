import { useEffect, useRef, useState } from 'react'
import { altitude, formatAlt } from '../lib/altitude'
import { useLang } from '../lib/i18n'
import Camp from './Camp'
import MiniRoute from './MiniRoute'
import Summit from './Summit'

const Arrow = ({ flip }) => (
  <svg
    viewBox="0 0 24 24"
    className={`h-4 w-4 ${flip ? 'rotate-180' : ''}`}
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

// Mobile & reduced-motion route: tappable mountain map + inline controls right
// above a single active card (with optional gentle horizontal swipe). You always
// see the climber move up the mountain without fighting vertical page scroll.
export default function RouteTrail({ camps, onOpenCabin }) {
  const { t, lang, pick } = useLang()
  const root = useRef(null)
  const touch = useRef(null)
  const inView = useRef(false)
  const currentRef = useRef(0)
  const [current, setCurrent] = useState(0)
  const n = camps.length
  const camp = camps[current]

  useEffect(() => {
    currentRef.current = current
    if (inView.current) altitude.set(camps[current].altitude, current === n - 1)
  }, [current, camps, n])

  useEffect(() => {
    const el = root.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting
        document.documentElement.toggleAttribute('data-in-route', entry.isIntersecting)
        const i = currentRef.current
        if (entry.isIntersecting) altitude.set(camps[i].altitude, i === n - 1)
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      document.documentElement.removeAttribute('data-in-route')
    }
  }, [camps, n])

  const goTo = (i) => setCurrent(Math.max(0, Math.min(n - 1, i)))

  const onTouchStart = (e) => {
    const pt = e.touches[0]
    touch.current = { x: pt.clientX, y: pt.clientY }
  }

  const onTouchEnd = (e) => {
    if (!touch.current) return
    const pt = e.changedTouches[0]
    const dx = pt.clientX - touch.current.x
    const dy = pt.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1)
    }
  }

  return (
    <div ref={root} className="mx-auto max-w-3xl px-5 pb-8 pt-14 sm:px-8">
      <h2 className="display t-5">{t.route.title}</h2>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-cream-dim">{t.route.lead}</p>

      {/* Interactive mountain map + inline controls right above the card */}
      <div className="card-frame mt-6 p-4">
        <div className="mx-auto max-w-[21rem]">
          <MiniRoute current={current} onSelect={goTo} onOpenCabin={onOpenCabin} label={t.gear.map} />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-cream/10 pt-3">
          <div className="min-w-0">
            <p className="eyebrow truncate">
              {pick(camp.camp)} · <span className="tabular-nums text-cream">{formatAlt(camp.altitude, lang)} m</span>
            </p>
            <p className="mt-0.5 text-[11px] text-cream/55">{t.route.tapHint}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              aria-label={t.route.prev}
              className="grid h-9 w-9 place-items-center rounded-full border border-cream/25 text-cream transition-opacity disabled:opacity-30"
            >
              <Arrow flip />
            </button>
            <span className="eyebrow min-w-[2.5rem] text-center tabular-nums">
              {current + 1}/{n}
            </span>
            <button
              type="button"
              onClick={() => goTo(current + 1)}
              disabled={current === n - 1}
              aria-label={t.route.next}
              className="grid h-9 w-9 place-items-center rounded-full bg-moss text-[#f3f4f0] transition-opacity disabled:opacity-30"
            >
              <Arrow />
            </button>
          </div>
        </div>

        {/* Quick-tap camp pills */}
        <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
          {camps.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === current ? 'true' : undefined}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                i === current
                  ? 'border-moss bg-moss text-[#f3f4f0]'
                  : i < current
                    ? 'border-moss/45 text-ochre'
                    : 'border-cream/15 text-cream/65'
              }`}
            >
              {pick(c.camp)}
            </button>
          ))}
        </div>
      </div>

      {/* Single active camp card: zero vertical scroll fighting */}
      <div
        key={camp.id}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="camp-enter mt-4"
      >
        {current === n - 1 ? <Summit camp={camp} idPrefix="trail" /> : <Camp camp={camp} idPrefix="trail" />}
      </div>
    </div>
  )
}
