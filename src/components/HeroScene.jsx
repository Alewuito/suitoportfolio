import { ridgePath, starField } from '../lib/trail'
import PerseidShower from './PerseidShower'
import ShootingStars from './ShootingStars'

// Vector hero illustration (viewBox 1600×900) powered entirely by CSS variables
// so Dark Mode (night pine) and Light Mode (alpine daylight) switch cleanly.

const SUMMIT = { x: 800, y: 210 }
const VIEW = { viewBox: '0 0 1600 900', preserveAspectRatio: 'xMidYMid slice' }

const LEFT_RIDGE = [
  [772, 248], [748, 262], [716, 318], [690, 330], [650, 392], [610, 410], [560, 470], [520, 486],
  [470, 540], [410, 566], [350, 610], [280, 628], [200, 662], [120, 676], [0, 700],
]
const RIGHT_RIDGE = [
  [826, 236], [850, 300], [880, 318], [912, 372], [950, 386], [1000, 452], [1060, 474], [1120, 530],
  [1190, 556], [1260, 600], [1340, 622], [1420, 660], [1500, 676], [1600, 690],
]
const SPINE = [[790, 320], [812, 430], [790, 560], [822, 700], [800, 900]]

const poly = (pts) => 'M' + pts.map(([x, y]) => `${x} ${y}`).join('L') + 'Z'

const PEAK = poly([[SUMMIT.x, SUMMIT.y], ...RIGHT_RIDGE, [1600, 900], [0, 900], ...[...LEFT_RIDGE].reverse()])
const LIT_FACE = poly([[SUMMIT.x, SUMMIT.y], ...LEFT_RIDGE, [0, 900], ...[...SPINE].reverse()])
const SNOW = poly([
  [SUMMIT.x, SUMMIT.y], [826, 236], [850, 300], [834, 292], [818, 316], [804, 296], [790, 318],
  [772, 296], [748, 306], [730, 300], [748, 262], [772, 248],
])
const RIDGE_LINE = 'M' + [...[...LEFT_RIDGE].reverse(), [SUMMIT.x, SUMMIT.y], ...RIGHT_RIDGE].map(([x, y]) => `${x} ${y}`).join('L')

function smooth(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1.map(Math.round).join(' ')} ${c2.map(Math.round).join(' ')} ${p2[0]} ${p2[1]}`
  }
  return d
}
const TRAIL_PTS = [
  [640, 900], [760, 822], [604, 744], [744, 662], [652, 584], [762, 502], [702, 432], [790, 362],
  [764, 300], [SUMMIT.x, SUMMIT.y + 4],
]
const TRAIL = smooth(TRAIL_PTS)
const WAYPOINTS = [TRAIL_PTS[2], TRAIL_PTS[4], TRAIL_PTS[6], TRAIL_PTS[8]]

const STRATA = [
  'M260 700L420 650L520 660L640 600',
  'M380 610L470 590L560 540L650 520',
  'M520 520L600 480L680 470',
  'M940 470L1010 500L1100 560L1190 600',
  'M900 400L960 430L1030 500',
  'M1080 640L1200 680L1330 700',
]

const BACK = ridgePath(13, { base: 640, amp: 260, steps: 20 })
const MID = ridgePath(31, { base: 760, amp: 170, steps: 22 })
const FORE = ridgePath(47, { base: 900, amp: 130, steps: 16 })
const STARS_STEADY = starField(9, 80).filter((s) => s.y < 540)
const STARS_SHIMMER = starField(23, 30).filter((s) => s.y < 480)

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      {/* Layer 1: sky, stars, green shooting star and distant ridges */}
      <div aria-hidden="true" data-depth="0.08" className="pointer-events-none absolute inset-0 will-change-transform">
        <svg {...VIEW} className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--sky-top)' }} />
              <stop offset="0.55" style={{ stopColor: 'var(--sky-mid)' }} />
              <stop offset="1" style={{ stopColor: 'var(--sky-bot)' }} />
            </linearGradient>
            <radialGradient id="hero-halo" cx={SUMMIT.x} cy={SUMMIT.y + 30} r="520" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#hero-sky)" />
          <rect width="1600" height="900" fill="url(#hero-halo)" />
          <g style={{ opacity: 'var(--star-opacity)' }} fill="var(--snow)">
            {STARS_STEADY.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fillOpacity={s.o * 0.85} />
            ))}
            <g className="star-shimmer">
              {STARS_SHIMMER.map((s, i) => (
                <circle key={i} cx={s.x} cy={s.y} r={s.r} fillOpacity={s.o * 0.9} />
              ))}
            </g>
          </g>
        </svg>
        <ShootingStars maxY={46} />
        <PerseidShower />
        <svg {...VIEW} className="absolute inset-0 h-full w-full">
          <path d={BACK} fill="var(--ridge-far)" />
          <path d={MID} fill="var(--ridge-mid)" />
        </svg>
      </div>

      {/* Layer 2: main peak and green animated route */}
      <svg {...VIEW} data-depth="0.16" data-peak className="absolute inset-0 h-full w-full will-change-transform">
        <defs>
          <linearGradient id="hero-peak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.2" style={{ stopColor: 'var(--peak-top)' }} />
            <stop offset="0.75" style={{ stopColor: 'var(--peak-bot)' }} />
          </linearGradient>
          <linearGradient id="hero-lit" x1="0.75" y1="0" x2="0.15" y2="0.8">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--snow)' }} stopOpacity="0.92" />
            <stop offset="1" style={{ stopColor: 'var(--snow)' }} stopOpacity="0.3" />
          </linearGradient>
          <mask id="hero-trail-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
            <path
              data-hero-trail
              d={TRAIL}
              pathLength="100"
              fill="none"
              stroke="#ffffff"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray="100"
              strokeDashoffset="0"
            />
          </mask>
        </defs>
        <path d={PEAK} fill="url(#hero-peak)" />
        <path d={LIT_FACE} fill="url(#hero-lit)" />
        {STRATA.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.5" strokeLinejoin="round" />
        ))}
        <path d={RIDGE_LINE} fill="none" stroke="var(--peak-stroke)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={SNOW} fill="url(#hero-snow)" />

        <path d={TRAIL} className="trail trail--ghost" style={{ strokeWidth: 2.5 }} />
        <path
          d={TRAIL}
          mask="url(#hero-trail-mask)"
          fill="none"
          stroke="var(--trail-done)"
          strokeOpacity="0.95"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="4 11"
        />
        {WAYPOINTS.map(([x, y], i) => (
          <circle key={i} data-hero-camp cx={x} cy={y} r="4.5" fill="var(--peak-bot)" stroke="var(--trail-done)" strokeWidth="1.8" />
        ))}

        <circle cx={SUMMIT.x} cy={SUMMIT.y} r="64" fill="none" stroke="var(--moss)" strokeOpacity="0.4" strokeDasharray="3 7" />
        <g data-hero-flag>
          <path d={`M${SUMMIT.x} ${SUMMIT.y}V${SUMMIT.y - 46}`} stroke="var(--cream)" strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M${SUMMIT.x} ${SUMMIT.y - 46}L${SUMMIT.x + 26} ${SUMMIT.y - 37}L${SUMMIT.x} ${SUMMIT.y - 28}Z`} fill="var(--moss)" />
        </g>
        <circle cx={SUMMIT.x} cy={SUMMIT.y} r="5" className="climber-pulse" />
        <circle cx={SUMMIT.x} cy={SUMMIT.y} r="5" fill="#ffffff" stroke="var(--moss)" strokeWidth="1.5" />
      </svg>

      {/* Layer 3: soft mist + foreground ridge */}
      <div aria-hidden="true" data-depth="0.28" className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform">
        <span className="cloud left-[-12%] top-[48%] h-[18%] w-[62%]" />
        <span className="cloud left-[46%] top-[56%] h-[16%] w-[58%]" />
        <svg {...VIEW} className="absolute inset-0 h-full w-full">
          <path d={FORE} fill="var(--ridge-fore)" />
        </svg>
      </div>
    </div>
  )
}
