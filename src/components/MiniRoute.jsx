import { useMemo } from 'react'
import { camps } from '../data/portfolio'
import { formatAlt } from '../lib/altitude'
import { useLang } from '../lib/i18n'
import { buildRoute, MOUNTAIN, PEAK } from '../lib/trail'

// Theme-reactive SVG tokens (Black + White + Natural Forest Green)
const INK = 'var(--cream)'
const ACCENT = 'var(--moss)'

// Small map of the route.
// - `active`: indexes of camps highlighted
// - `current`: optional climber position (mobile route)
// - `onSelect(i)`: click/tap handler on each camp dot
// - `onHover(i | null)`: hover handler on each camp dot (mouse glide live preview)
export default function MiniRoute({ active = [], current, selected, onSelect, onHover, label, className = '' }) {
  const { lang, pick } = useLang()
  const route = useMemo(() => buildRoute(camps), [])
  const { points, legs, trail } = route
  const x0 = Math.min(...points.map((p) => p.x)) - 340
  const y0 = PEAK.y - 120
  const w = PEAK.x + 250 - x0
  const h = Math.max(...points.map((p) => p.y)) + 110 - y0
  const hasFilter = active.length > 0 || selected != null

  return (
    <svg
      viewBox={`${x0} ${y0} ${w} ${h}`}
      role="img"
      aria-label={label}
      data-filter={hasFilter}
      className={`mini-route block h-auto w-full ${className}`}
    >
      <path d={MOUNTAIN} fill={INK} fillOpacity="0.06" stroke={INK} strokeOpacity="0.26" strokeWidth="3" />
      <path d={trail} fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="5" strokeDasharray="4 18" strokeLinecap="round" />
      {current != null &&
        legs.slice(0, current).map((d, i) => (
          <path key={i} d={d} fill="none" stroke={ACCENT} strokeOpacity="0.95" strokeWidth="7.5" strokeLinecap="round" />
        ))}
      {points.map((p, i) => {
        const interactive = typeof onSelect === 'function' || typeof onHover === 'function'
        const isOn = active.includes(i) || selected === i
        return (
          <g
            key={camps[i].id}
            className={`mini-camp ${interactive ? 'mini-camp--interactive cursor-pointer' : ''}`}
            data-on={isOn}
            data-state={current == null ? undefined : i < current ? 'done' : i === current ? 'here' : 'next'}
            onClick={typeof onSelect === 'function' ? () => onSelect(i) : undefined}
            onPointerEnter={typeof onHover === 'function' ? (e) => e.pointerType === 'mouse' && onHover(i) : undefined}
            onPointerLeave={typeof onHover === 'function' ? (e) => e.pointerType === 'mouse' && onHover(null) : undefined}
            onFocus={typeof onHover === 'function' ? () => onHover(i) : undefined}
            onBlur={typeof onHover === 'function' ? () => onHover(null) : undefined}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-pressed={interactive && selected != null ? selected === i : undefined}
            aria-label={
              interactive
                ? `${pick(camps[i].camp)}, ${camps[i].project}, ${formatAlt(camps[i].altitude, lang)} m`
                : undefined
            }
            onKeyDown={
              typeof onSelect === 'function'
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelect(i)
                    }
                  }
                : undefined
            }
          >
            {interactive && <circle cx={p.x} cy={p.y} r="78" fill="transparent" />}
            <circle className="mini-ring" cx={p.x} cy={p.y} r="18" fill={INK} fillOpacity="0" />
            <circle className="mini-dot" cx={p.x} cy={p.y} r="19" fill={INK} />
            <text className="mini-label" x={p.x - 48} y={p.y + 20} textAnchor="end">
              {formatAlt(camps[i].altitude, lang)}
            </text>
          </g>
        )
      })}
      {current != null && (
        <g
          aria-hidden="true"
          className="mini-climber"
          style={{ transform: `translate(${points[current].x}px, ${points[current].y - 62}px)` }}
        >
          <path d="M0 0V36" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M0 0L34 11L0 22Z" fill={ACCENT} />
        </g>
      )}
    </svg>
  )
}
