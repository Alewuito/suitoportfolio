import { useMemo } from 'react'
import { camps } from '../data/portfolio'
import { formatAlt } from '../lib/altitude'
import { emitEggAction } from '../lib/eggs'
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
export default function MiniRoute({
  active = [],
  current,
  selected,
  onSelect,
  onHover,
  onOpenCabin,
  label,
  className = '',
}) {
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
      {typeof onOpenCabin === 'function' && (
        <g
          transform="translate(668 998)"
          role="button"
          tabIndex={0}
          aria-label={
            lang === 'en'
              ? 'Hidden mountain cabin — open Bocatería Lex Flavia easter egg'
              : 'Casita perdida en la montaña — abrir guiño de Bocatería Lex Flavia'
          }
          className="cabin-refuge cursor-pointer"
          onClick={(e) => {
            e.stopPropagation()
            onOpenCabin()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpenCabin()
            }
          }}
        >
          <circle cx="0" cy="0" r="72" fill="transparent" />
          <circle cx="0" cy="3" r="28" fill="#f5c97a" className="cabin-glow" />
          <g className="cabin-house">
            <path
              d="M-16 14V-2L0 -14L16 -2V14Z"
              fill="var(--surface)"
              stroke={INK}
              strokeOpacity="0.38"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M-21 -1L0 -18L21 -1"
              fill="none"
              stroke="var(--moss)"
              strokeOpacity="0.65"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="-5" y="1" width="10" height="8" rx="1.6" fill="#e6be74" className="cabin-window" />
          </g>
        </g>
      )}
      {current != null && (
        <g
          aria-hidden={current !== points.length - 1 ? 'true' : undefined}
          role={current === points.length - 1 ? 'button' : undefined}
          tabIndex={current === points.length - 1 ? 0 : undefined}
          aria-label={
            current === points.length - 1
              ? lang === 'en'
                ? 'Summit flag — launch Perseids'
                : 'Bandera de la cumbre — lanzar Perseidas'
              : undefined
          }
          onClick={
            current === points.length - 1
              ? (e) => {
                  e.stopPropagation()
                  emitEggAction('trigger-perseids')
                }
              : undefined
          }
          onKeyDown={
            current === points.length - 1
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    emitEggAction('trigger-perseids')
                  }
                }
              : undefined
          }
          className={`mini-climber ${current === points.length - 1 ? 'summit-flag-trigger cursor-pointer' : ''}`}
          style={{ transform: `translate(${points[current].x}px, ${points[current].y - 62}px)` }}
        >
          {current === points.length - 1 && <circle cx="14" cy="14" r="64" fill="transparent" />}
          <path d="M0 0V36" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M0 0L34 11L0 22Z" fill={ACCENT} className="summit-flag-cloth" />
        </g>
      )}
    </svg>
  )
}
