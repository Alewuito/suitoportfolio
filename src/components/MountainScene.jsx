import { formatAlt } from '../lib/altitude'
import { useLang } from '../lib/i18n'
import { BACK_PEAKS, COULOIRS, flankX, LIGHT_FACE, MOUNTAIN, PEAK, RIM_LIGHT, STRATA, WORLD } from '../lib/trail'

// The camera plane: main mountain, dashed ghost trail, directly stroked green
// progress legs, camp waypoints, flags & climber — fully reactive to Light/Dark mode.
export default function MountainScene({ route, camps }) {
  const { lang, pick } = useLang()
  const { points, legs, trail } = route
  const last = points.length - 1

  return (
    <svg
      viewBox={`0 0 ${WORLD.w} ${WORLD.h}`}
      className="block h-full w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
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
              <path d={`M${p.x} ${p.y}V${p.y - pole}`} stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
              <path
                d={`M${p.x} ${p.y - pole}L${p.x + fly} ${p.y - pole + fly * 0.34}L${p.x} ${p.y - pole + fly * 0.68}Z`}
                fill={isSummit ? 'var(--moss-text)' : 'var(--moss)'}
              />
            </g>
          </g>
        )
      })}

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
