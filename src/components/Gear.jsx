import { useMemo, useRef, useState } from 'react'
import { camps, gear } from '../data/portfolio'
import { formatAlt } from '../lib/altitude'
import { useLang } from '../lib/i18n'
import { useReveal } from '../hooks/useReveal'
import MiniRoute from './MiniRoute'
import SectionHead from './SectionHead'

function campTechSet(camp) {
  const stack = Array.isArray(camp.stack) ? camp.stack : Object.values(camp.stack).flat()
  return new Set([...stack, ...(camp.tools ?? [])].map((item) => item.toLowerCase()))
}

function buildTechIndex() {
  const byTech = new Map()
  const byCamp = camps.map((camp, i) => {
    const set = campTechSet(camp)
    set.forEach((tech) => byTech.set(tech, [...(byTech.get(tech) ?? []), i]))
    return set
  })
  return { byTech, byCamp }
}

export default function Gear() {
  const { t, lang, pick } = useLang()
  const root = useRef(null)
  const [tech, setTech] = useState(null)
  const [lockedCamp, setLockedCamp] = useState(null)
  const [hoveredCamp, setHoveredCamp] = useState(null)
  const [groupFilter, setGroupFilter] = useState('all')
  const { byTech, byCamp } = useMemo(buildTechIndex, [])

  useReveal(root)

  // Live hover on any altitude dot previews its stack immediately; clicking locks/unlocks it.
  const activeCamp = hoveredCamp != null ? hoveredCamp : lockedCamp
  const activeCamps = activeCamp != null ? [activeCamp] : tech ? (byTech.get(tech.toLowerCase()) ?? []) : []
  const campTechs = activeCamp != null ? byCamp[activeCamp] : null

  const matchedGearCount = useMemo(() => {
    if (!campTechs) return 0
    return gear.reduce(
      (sum, group) => sum + group.items.filter((item) => campTechs.has(item.toLowerCase())).length,
      0,
    )
  }, [campTechs])

  const selectCamp = (i) => {
    setTech(null)
    setLockedCamp((prev) => {
      const next = prev === i ? null : i
      if (next != null) setGroupFilter('all')
      return next
    })
  }

  const hoverCamp = (i) => {
    if (i != null) setTech(null)
    setHoveredCamp(i)
  }

  const hoverTech = (item) => ({
    onPointerEnter: (e) => {
      if (e.pointerType === 'mouse' && lockedCamp == null) setTech(item)
    },
    onPointerLeave: (e) => {
      if (e.pointerType === 'mouse' && lockedCamp == null) setTech(null)
    },
    onFocus: () => {
      if (lockedCamp == null) setTech(item)
    },
    onBlur: () => {
      if (lockedCamp == null) setTech(null)
    },
    onClick: () => {
      setLockedCamp(null)
      setHoveredCamp(null)
      setTech((prev) => (prev === item ? null : item))
    },
  })

  const visibleGroups = groupFilter === 'all' ? gear : gear.filter((g) => g.id === groupFilter)

  return (
    <section ref={root} id="mochila" aria-labelledby="mochila-title" className="section">
      <SectionHead title={t.gear.title} lead={t.gear.lead} id="mochila-title" />

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch">
        <div data-group className="card-frame flex flex-col justify-between p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">{t.route.title}</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-cream/55">
              <span aria-hidden="true" className="chip-dot" />
              {t.gear.onRoute}
            </span>
          </div>

          <div className="my-auto flex flex-1 items-center justify-center py-5">
            <div className="w-full max-w-[24rem] lg:max-w-none">
              <MiniRoute
                active={activeCamps}
                selected={activeCamp}
                onSelect={selectCamp}
                onHover={hoverCamp}
                label={t.gear.map}
              />
            </div>
          </div>

          <div aria-live="polite" className="min-h-[3.5rem] border-t border-cream/10 pt-4 text-[13px] leading-relaxed text-cream/75">
            {activeCamp != null ? (
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-cream">
                    {pick(camps[activeCamp].camp)} · {formatAlt(camps[activeCamp].altitude, lang)} m —{' '}
                    <span className="text-ochre">{camps[activeCamp].project}</span>
                  </p>
                  <p className="mt-1 text-[12.5px] text-cream/65">
                    {matchedGearCount} {t.gear.usedCount}
                  </p>
                </div>
                {lockedCamp != null && (
                  <button
                    type="button"
                    onClick={() => setLockedCamp(null)}
                    className="shrink-0 rounded-full border border-cream/25 px-2.5 py-1 text-[11px] font-medium text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink"
                  >
                    {t.gear.clear}
                  </button>
                )}
              </div>
            ) : !tech ? (
              <p>{t.gear.hint}</p>
            ) : activeCamps.length === 0 ? (
              <p>
                <strong className="font-medium text-cream">{tech}</strong> {t.gear.unused}
              </p>
            ) : (
              <p>
                <strong className="font-medium text-cream">{tech}</strong>
                {' → '}
                {activeCamps.map((i) => `${pick(camps[i].camp)} · ${camps[i].project}`).join(' / ')}
              </p>
            )}
          </div>
        </div>

        <div>
          {/* Mobile category filter */}
          <div className="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
            <button
              type="button"
              onClick={() => setGroupFilter('all')}
              aria-pressed={groupFilter === 'all'}
              className="chip chip--btn shrink-0"
            >
              {t.gear.allGroups}
            </button>
            {gear.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setGroupFilter(group.id)}
                aria-pressed={groupFilter === group.id}
                className="chip chip--btn shrink-0"
              >
                {pick(group.title)}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {visibleGroups.map((group, idx) => {
              const groupHasMatch =
                !campTechs || group.items.some((item) => campTechs.has(item.toLowerCase()))
              return (
                <div
                  key={group.id}
                  data-group
                  style={{ '--stagger': `${idx * 45}ms` }}
                  className={`card-frame p-5 transition-opacity duration-250 ${
                    campTechs && !groupHasMatch ? 'opacity-40' : ''
                  }`}
                >
                  <h3 className="text-[15px] font-semibold leading-snug text-cream">{pick(group.title)}</h3>
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => {
                      const inSelectedCamp = campTechs ? campTechs.has(item.toLowerCase()) : false
                      const dimmed = campTechs != null && !inSelectedCamp
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            className={`chip chip--btn ${
                              inSelectedCamp ? 'chip--matched' : ''
                            } ${dimmed ? 'opacity-30' : ''}`}
                            aria-pressed={tech === item || inSelectedCamp}
                            {...hoverTech(item)}
                          >
                            {item}
                            {byTech.has(item.toLowerCase()) && (
                              <>
                                <span className="chip-dot" aria-hidden="true" />
                                <span className="sr-only">({t.gear.onRoute})</span>
                              </>
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
