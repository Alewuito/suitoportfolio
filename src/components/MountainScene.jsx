import { formatAlt } from '../lib/altitude'
import { emitEggAction } from '../lib/eggs'
import { useLang } from '../lib/i18n'
import { BACK_PEAKS, COULOIRS, flankX, LIGHT_FACE, MOUNTAIN, PEAK, RIM_LIGHT, STRATA, WORLD } from '../lib/trail'

// Deeply hidden alpine refuge tucked into the shadowed cliff between Camp I & Camp II.
const CABIN = { x: 668, y: 998 }

// The camera plane: main mountain, dashed ghost trail, directly stroked green
// progress legs, camp waypoints, hidden refuge, flags & climber — reactive to Light/Dark mode.
export default function MountainScene({ route, camps, onOpenCabin }) {
  const { lang, pick } = useLang()
  const { points, legs, trail } = route
  const last = points.length - 1
  const cabinLabel = lang === 'en' ? 'My home' : 'Mi hogar'
  const cabinAria =
    lang === 'en'
      ? 'Hidden mountain cabin — open Bocatería Lex Flavia easter egg'
      : 'Casita perdida en la montaña — abrir guiño de Bocatería Lex Flavia'

  return (
    <svg viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} className="block h-full w-full overflow-visible">
      <defs>
        <linearGradient id="mountain-fill" gradientUnits="userSpaceOnUse" {...RIM_LIGHT}>
          <stop offset="0" style={{ stopColor: 'var(--peak-rim)' }} />
          <stop offset="0.12" style={{ stopColor: 'var(--peak-top)' }} />
          <stop offset="0.45" style={{ stopColor: 'var(--peak-mid)' }} />
          <stop offset="1" style={{ stopColor: 'var(--peak-bot)' }} />
        </linearGradient>
        <radialGradient id="bank-fill">
          <stop offset="0" style={{ stopColor: 'var(--snow)' }} stopOpacity="0.4" />
          <stop offset="0.55" style={{ stopColor: 'var(--snow)' }} stopOpacity="0.16" />
          <stop offset="1" style={{ stopColor: 'var(--snow)' }} stopOpacity="0" />
        </radialGradient>
      </defs>

      {BACK_PEAKS.map((d, i) => (
        <path key={i} d={d} fill="var(--ridge-mid)" />
      ))}
      <path d={MOUNTAIN} fill="url(#mountain-fill)" stroke="var(--peak-stroke)" strokeWidth="1.6" />
      <path d={LIGHT_FACE} fill="#ffffff" fillOpacity="0.05" />
      {STRATA.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#ffffff"
          strokeOpacity={0.09 - i * 0.015}
          strokeWidth="2"
          strokeDasharray="150 46 34 80 220 60"
          strokeLinejoin="round"
        />
      ))}
      {COULOIRS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#ffffff" strokeOpacity="0.075" strokeWidth="2" strokeLinejoin="round" />
      ))}

      {/* Dashed route ahead + direct stroke-dashoffset green legs as climber ascends */}
      <path d={trail} className="trail trail--ghost" />
      {legs.map((d, i) => (
        <path key={i} data-leg d={d} pathLength="100" strokeDashoffset="100" className="trail-leg" />
      ))}

      {points.map((p, i) => {
        const isSummit = i === last
        const pole = isSummit ? 78 : 50
        const fly = isSummit ? 40 : 26
        // Anchor every camp label in clean open sky just outside the left ridge,
        // linked to its waypoint by a crisp hairline callout so zoomed-out labels never clash.
        const labelX = Math.round(flankX(p.y) - 26)
        return (
          <g key={camps[i].id}>
            <line
              x1={labelX + 14}
              y1={p.y}
              x2={p.x - 13}
              y2={p.y}
              stroke="var(--moss-text)"
              strokeOpacity="0.48"
              strokeWidth="1.5"
              strokeDasharray="3 5"
            />
            <circle cx={p.x} cy={p.y} r="7.5" fill="var(--peak-bot)" stroke="var(--moss-text)" strokeWidth="2.4" />
            <text
              x={labelX}
              y={p.y + 6}
              textAnchor="end"
              className={isSummit ? 'camp-label camp-label--summit' : 'camp-label'}
            >
              {pick(camps[i].camp)} · {formatAlt(camps[i].altitude, lang)} m
            </text>
            <g data-flag>
              {isSummit ? (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={lang === 'en' ? 'Summit flag — launch Perseids' : 'Bandera de la cumbre — lanzar Perseidas'}
                  className="summit-flag-trigger cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation()
                    emitEggAction('trigger-perseids')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      emitEggAction('trigger-perseids')
                    }
                  }}
                >
                  <circle cx={p.x + fly * 0.4} cy={p.y - pole * 0.6} r="56" fill="transparent" />
                  <path d={`M${p.x} ${p.y}V${p.y - pole}`} stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
                  <path
                    d={`M${p.x} ${p.y - pole}L${p.x + fly} ${p.y - pole + fly * 0.34}L${p.x} ${p.y - pole + fly * 0.68}Z`}
                    fill="var(--moss-text)"
                    className="summit-flag-cloth"
                  />
                </g>
              ) : (
                <>
                  <path d={`M${p.x} ${p.y}V${p.y - pole}`} stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
                  <path
                    d={`M${p.x} ${p.y - pole}L${p.x + fly} ${p.y - pole + fly * 0.34}L${p.x} ${p.y - pole + fly * 0.68}Z`}
                    fill="var(--moss)"
                  />
                </>
              )}
            </g>
          </g>
        )
      })}

      {/* Deeply hidden cabin blended into the cliff + occasional little figure stepping out */}
      {typeof onOpenCabin === 'function' && (
        <g
          transform={`translate(${CABIN.x} ${CABIN.y})`}
          role="button"
          tabIndex={0}
          aria-label={cabinAria}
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
          {/* Generous invisible hit area */}
          <circle cx="0" cy="0" r="36" fill="transparent" />
          {/* Warm glow appears only when discovered (hover/focus) */}
          <circle cx="0" cy="1" r="15" fill="#f5c97a" className="cabin-glow" />
          {/* Faint rocky shelf */}
          <path d="M-13 8L18 8" stroke="var(--cream)" strokeWidth="1.2" strokeLinecap="round" className="cabin-shelf" />
          {/* Chimney smoke wakes up on hover */}
          <path
            d="M4.5 -8C5.5 -11.5 8 -13 7 -16.5"
            fill="none"
            stroke="var(--cream)"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="cabin-smoke"
          />
          {/* Tiny muted cabin silhouette */}
          <g className="cabin-house">
            <rect
              x="3.2"
              y="-7.8"
              width="2.4"
              height="4.8"
              rx="0.5"
              fill="var(--peak-mid)"
              stroke="var(--cream)"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
            <path
              d="M-7.5 7.5V-0.5L0 -6.5L7.5 -0.5V7.5Z"
              fill="var(--peak-bot)"
              stroke="var(--cream)"
              strokeOpacity="0.34"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path
              d="M-10 0L0 -7.8L10 0"
              fill="none"
              stroke="var(--moss)"
              strokeOpacity="0.62"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Tiny dim warm window ("home") */}
            <rect x="-2.4" y="0.8" width="4.8" height="3.8" rx="0.7" fill="#e6be74" className="cabin-window" />
          </g>

          {/* Little figure that occasionally steps out of the cabin, waves, and goes back inside */}
          <g className="cabin-walker" aria-hidden="true">
            <circle cx="0" cy="-1.2" r="1.65" fill="var(--cream)" />
            <path
              d="M0 0.6V4.4M0 4.4L-1.6 7.5M0 4.4L1.6 7.5M0 1.8L-2.1 3.6"
              fill="none"
              stroke="var(--cream)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0 1.8L2.5 -0.4"
              fill="none"
              stroke="var(--cream)"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="cabin-walker-arm"
            />
          </g>

          {/* Quiet hover-only hint */}
          <text x="0" y="21" textAnchor="middle" className="cabin-hint">
            {cabinLabel}
          </text>
        </g>
      )}

      {/* Cloud bank that parts dramatically at the summit */}
      <g data-bank="left">
        <ellipse cx={PEAK.x - 330} cy={PEAK.y + 70} rx="330" ry="120" fill="url(#bank-fill)" />
        <ellipse cx={PEAK.x - 150} cy={PEAK.y + 10} rx="240" ry="120" fill="url(#bank-fill)" />
        <ellipse cx={PEAK.x - 60} cy={PEAK.y - 70} rx="190" ry="100" fill="url(#bank-fill)" />
      </g>
      <g data-bank="right">
        <ellipse cx={PEAK.x + 330} cy={PEAK.y + 60} rx="340" ry="120" fill="url(#bank-fill)" />
        <ellipse cx={PEAK.x + 150} cy={PEAK.y} rx="240" ry="120" fill="url(#bank-fill)" />
        <ellipse cx={PEAK.x + 50} cy={PEAK.y - 80} rx="180" ry="96" fill="url(#bank-fill)" />
      </g>

      <g data-climber>
        <circle r="8.5" className="climber-pulse" />
        <circle r="8.5" fill="#ffffff" stroke="var(--trail-done)" strokeWidth="2.5" />
      </g>
    </svg>
  )
}
