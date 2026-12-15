import { useEffect, useRef, useState } from 'react'
import { EGG_IDS, EGGS_META, emitEggAction, getCtfTier, getUnlockedEggs, subscribeEggs } from '../lib/eggs'
import { useLang } from '../lib/i18n'

const CTF_PALETTE = [
  { fill: 'var(--moss-text)', stroke: '#8ce896', slot: 'egg-slot--on', label: { es: 'Sin pistas (verde)', en: 'No hints (green)' } },
  { fill: '#d9a441', stroke: '#f5d27a', slot: 'egg-slot--gold', label: { es: 'Con 1 pista (oro)', en: '1 hint used (gold)' } },
  { fill: '#b87043', stroke: '#e09d70', slot: 'egg-slot--bronze', label: { es: 'Con 2 pistas (bronce)', en: '2 hints used (bronze)' } },
]

// Custom crafted SVG emblems for each Easter Egg badge.
function EggBadgeIcon({ id, unlocked, ctfTier = 0, size = 'sm' }) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'

  if (id === 'cabin') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M3.5 11.5L12 4.5l8.5 7"
          stroke={unlocked ? 'var(--moss-text)' : 'currentColor'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M6.5 10.5V19.5h11v-9" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <rect
          x="10"
          y="13"
          width="4"
          height="3.8"
          rx="0.8"
          fill={unlocked ? '#f5c97a' : 'currentColor'}
          fillOpacity={unlocked ? 1 : 0.4}
        />
      </svg>
    )
  }

  if (id === 'perseids') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path
          d="M4 17.5L16.5 6.5"
          stroke={unlocked ? 'var(--moss-text)' : 'currentColor'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 11L11.5 6"
          stroke={unlocked ? 'var(--moss-text)' : 'currentColor'}
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M17.5 3.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"
          fill={unlocked ? '#8ce896' : 'currentColor'}
        />
      </svg>
    )
  }

  if (id === 'terminal') {
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <rect
          x="3"
          y="4.5"
          width="18"
          height="15"
          rx="3"
          stroke="currentColor"
          strokeOpacity={unlocked ? 0.85 : 0.6}
          strokeWidth="1.7"
        />
        <path
          d="M7.5 9.5L10.5 12l-3 2.5"
          stroke={unlocked ? 'var(--moss-text)' : 'currentColor'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 14.5h4"
          stroke={unlocked ? '#8ce896' : 'currentColor'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (id === 'ctf') {
    const pal = CTF_PALETTE[Math.max(0, Math.min(2, ctfTier))] ?? CTF_PALETTE[0]
    return (
      <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
        <path d="M6.5 4.5V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M6.5 5.5h11.5l-2.6 4 2.6 4H6.5V5.5Z"
          fill={unlocked ? pal.fill : 'none'}
          stroke={unlocked ? pal.stroke : 'currentColor'}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  // console / DevTools
  return (
    <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
      <path
        d="M8.5 8L4 12l4.5 4M15.5 8L20 12l-4.5 4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 6.5l-3 11"
        stroke={unlocked ? 'var(--moss-text)' : 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const UI = {
  es: {
    aria: 'Insignias secretas',
    title: 'Insignias secretas',
    allDone: 'Todas desbloqueadas · 3.479 m',
    unlockedToast: 'Insignia desbloqueada',
    replay: 'Abrir',
    lockedName: '???',
    lockedDesc: 'Secreto sin descubrir',
    desktopOnly: 'Solo ordenador',
  },
  en: {
    aria: 'Secret badges',
    title: 'Secret badges',
    allDone: 'All unlocked · 3,479 m',
    unlockedToast: 'Badge unlocked',
    replay: 'Open',
    lockedName: '???',
    lockedDesc: 'Undiscovered secret',
    desktopOnly: 'Desktop only',
  },
}

// Top-left rounded pill matching Nav's style, showing custom badges for unlocked Easter Eggs (no spoilers).
export default function EasterHud() {
  const { lang, pick } = useLang()
  const ui = UI[lang] ?? UI.es
  const [unlocked, setUnlocked] = useState(() => getUnlockedEggs())
  const [ctfTier, setCtfTier] = useState(() => getCtfTier())
  const [open, setOpen] = useState(false)
  const [recent, setRecent] = useState(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    let toastTimer = null
    return subscribeEggs((list, newlyUnlocked) => {
      setUnlocked(list)
      setCtfTier(getCtfTier())
      if (newlyUnlocked) {
        setRecent(newlyUnlocked)
        clearTimeout(toastTimer)
        toastTimer = window.setTimeout(() => setRecent(null), 3400)
      }
    })
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const count = unlocked.length
  const total = EGG_IDS.length
  const allDone = count === total
  const ctfPal = CTF_PALETTE[Math.max(0, Math.min(2, ctfTier))] ?? CTF_PALETTE[0]
  const slotClass = (id, isUnlocked) => {
    if (!isUnlocked) return 'egg-slot--off'
    return id === 'ctf' ? ctfPal.slot : 'egg-slot--on'
  }

  return (
    <>
      <div
        ref={wrapRef}
        className="fixed left-3.5 top-3.5 z-[58] md:left-4 md:top-[64px] lg:left-6 lg:top-4"
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={`${ui.aria}: ${count}/${total}`}
          className={`nav-pill egg-hud-pill flex h-9 items-center gap-1 rounded-full px-2 text-[11px] font-semibold transition-transform active:scale-95 sm:h-auto sm:gap-2 sm:px-2.5 sm:py-1.5 sm:text-[12px] ${
            allDone ? 'egg-hud-pill--complete' : ''
          }`}
        >
          <span className="flex items-center gap-0.5 sm:gap-1">
            {EGG_IDS.map((id) => {
              const isUnlocked = unlocked.includes(id)
              const isNew = recent === id
              return (
                <span
                  key={id}
                  className={`egg-slot grid h-[22px] w-[22px] place-items-center rounded-full sm:h-6 sm:w-6 ${slotClass(id, isUnlocked)} ${
                    isNew ? 'egg-slot--pop' : ''
                  }`}
                >
                  <EggBadgeIcon id={id} unlocked={isUnlocked} ctfTier={ctfTier} />
                </span>
              )
            })}
          </span>
          <span
            className={`px-1 font-mono text-[10.5px] tabular-nums sm:text-[11.5px] ${
              allDone ? 'text-ochre' : 'text-cream/75'
            }`}
          >
            {count}/{total}
          </span>
        </button>

        {open && (
          <div className="egg-popover card-frame mt-2 w-[min(19rem,calc(100vw-24px))] p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2 border-b border-cream/10 pb-2.5">
              <p className="eyebrow text-ochre">{allDone ? ui.allDone : ui.title}</p>
              <span className="font-mono text-[11px] font-semibold tabular-nums text-cream/70">
                {count}/{total}
              </span>
            </div>

            <ul className="mt-2.5 space-y-2">
              {EGG_IDS.map((id) => {
                const meta = EGGS_META[id]
                const isUnlocked = unlocked.includes(id)
                return (
                  <li
                    key={id}
                    className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors ${
                      isUnlocked
                        ? 'border-ochre/35 bg-moss/10'
                        : 'border-cream/10 bg-surface-sub/55'
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${slotClass(id, isUnlocked)}`}
                    >
                      <EggBadgeIcon id={id} unlocked={isUnlocked} ctfTier={ctfTier} size="md" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className={`truncate text-[12.5px] font-semibold ${isUnlocked ? 'text-cream' : 'text-cream/55'}`}>
                          {isUnlocked ? pick(meta.name) : ui.lockedName}
                        </p>
                        {!isUnlocked && id === 'console' && (
                          <span className="shrink-0 rounded-full border border-cream/15 bg-surface px-1.5 py-0.5 font-mono text-[9.5px] font-medium leading-none text-cream-dim">
                            {ui.desktopOnly}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] leading-snug text-cream-dim">
                        {isUnlocked
                          ? id === 'ctf'
                            ? `${pick(ctfPal.label)}`
                            : pick(meta.desc)
                          : ui.lockedDesc}
                      </p>
                    </div>
                    {isUnlocked && meta.action && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false)
                          emitEggAction(meta.action)
                        }}
                        className="shrink-0 rounded-full border border-ochre/45 bg-moss/20 px-2.5 py-1 text-[10.5px] font-semibold text-cream transition-colors hover:bg-moss hover:text-[#f3f4f0]"
                      >
                        {ui.replay}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Subtle unlock notification toast */}
      {recent && (
        <div
          role="status"
          aria-live="polite"
          className="egg-toast nav-pill pointer-events-none fixed bottom-5 left-1/2 z-[78] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-3.5 py-2 text-[12px] sm:bottom-6"
        >
          <span className={`${slotClass(recent, true)} grid h-6 w-6 place-items-center rounded-full`}>
            <EggBadgeIcon id={recent} unlocked ctfTier={ctfTier} />
          </span>
          <span className="whitespace-nowrap">
            <span className="text-cream-dim">{ui.unlockedToast}:</span>{' '}
            <strong className="font-semibold text-cream">{pick(EGGS_META[recent].name)}</strong>
          </span>
        </div>
      )}
    </>
  )
}
