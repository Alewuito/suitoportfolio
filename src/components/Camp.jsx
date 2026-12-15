import { useState } from 'react'
import { focus } from '../data/portfolio'
import { formatAlt } from '../lib/altitude'
import { useLang } from '../lib/i18n'
import { GitHub, Lock } from './icons'
import Pill from './Pill'

export function ExpandToggle({ open, onToggle, controlsId }) {
  const { lang } = useLang()
  const label = open ? (lang === 'en' ? 'Less details' : 'Menos detalle') : lang === 'en' ? 'More details' : 'Ver más'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controlsId}
      className="expand-btn mt-3 inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-surface-sub/60 px-3 py-1 text-[12px] font-medium text-cream/85 transition-colors hover:border-ochre/55 hover:text-cream lg:hidden"
    >
      <span>{label}</span>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-3.5 w-3.5 text-ochre transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  )
}

export function HighlightList({ items, dotClass = 'bg-moss' }) {
  if (!items?.length) return null
  return (
    <ul className="mt-3.5 space-y-2 border-t border-cream/10 pt-3.5">
      {items.map((item) => {
        const key = typeof item === 'string' ? item : item.lead
        return (
          <li key={key} className="flex gap-2.5 text-[13.5px] leading-snug text-cream/75">
            <span aria-hidden="true" className={`mt-[0.48em] h-1.5 w-1.5 flex-none rounded-full ${dotClass}`} />
            <span>
              {typeof item === 'string' ? (
                item
              ) : (
                <>
                  <strong className="font-semibold text-cream">{item.lead}</strong>
                  {' — '}
                  {item.text}
                </>
              )}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export function ProjectLinks({ camp }) {
  const { t } = useLang()
  const { links } = camp
  const items = [
    links?.code && !camp.private && { href: links.code, label: t.route.code },
    links?.demo && { href: links.demo, label: t.route.demo, ghost: true },
  ].filter(Boolean)
  if (!items.length && !camp.private && !camp.team) return null
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <Pill key={item.label} href={item.href} external small ghost={item.ghost} green={!item.ghost}>
          {item.label}
        </Pill>
      ))}
      {camp.private && (
        <span className="private-badge" title={t.route.privateHint}>
          <Lock className="h-3 w-3" />
          {t.route.private}
          {camp.soon && <span className="soon">· {t.route.soon}</span>}
          <span className="sr-only">. {t.route.privateHint}</span>
        </span>
      )}
      {camp.team && (
        <span className="repo-badge">
          <GitHub className="h-3 w-3" />
          {t.route.team}
        </span>
      )}
    </div>
  )
}

export function StackChips({ items }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function AreaTags({ ids, className = '' }) {
  const { pick } = useLang()
  if (!ids?.length) return null
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {ids.map((id) => {
        const area = focus.find((f) => f.id === id)
        return area ? (
          <li key={id} className="area-tag">
            {pick(area.short)}
          </li>
        ) : null
      })}
    </ul>
  )
}

export function CampMeta({ camp }) {
  const { t, lang, pick } = useLang()
  const grade = t.grades[camp.grade.replace(/[+-]$/, '')]
  return (
    <div className="eyebrow flex items-center gap-3">
      <span>{pick(camp.camp)}</span>
      <span aria-hidden="true" className="h-px w-4 bg-cream/30" />
      <span className="tabular-nums">{formatAlt(camp.altitude, lang)} m</span>
      <span className={`grade-badge ml-auto ${camp.grade === 'ED' ? '!border-ochre !text-ochre' : ''}`} title={grade}>
        <span className="sr-only">
          {t.route.grade}: {grade ? `${grade} ` : ''}
        </span>
        {camp.grade}
      </span>
    </div>
  )
}

export default function Camp({ camp, idPrefix = 'camp' }) {
  const { t, pick } = useLang()
  const [expanded, setExpanded] = useState(false)
  const titleId = `${idPrefix}-${camp.id}`
  const detailsId = `${idPrefix}-${camp.id}-details`
  const highlights = camp.highlights ? pick(camp.highlights) : []

  return (
    <article aria-labelledby={titleId} className="card-frame max-h-[82svh] w-full overflow-y-auto p-5 sm:p-6">
      <CampMeta camp={camp} />
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 id={titleId} className="display display--wrap t-4">
          {camp.project}
        </h3>
        <AreaTags ids={camp.areas} />
      </div>

      <p className="mt-2.5 text-[14.5px] font-medium leading-snug text-cream/90">{pick(camp.summary ?? camp.pitch)}</p>

      {highlights.length > 0 && (
        <>
          <ExpandToggle open={expanded} onToggle={() => setExpanded((v) => !v)} controlsId={detailsId} />
          <div id={detailsId} className="expand-panel" data-open={expanded}>
            <div className="expand-panel-inner">
              <HighlightList items={highlights} dotClass="bg-ochre" />
              <p className="mt-3.5 text-[12.5px] text-cream/65">
                <span className="eyebrow mr-2">{t.route.role}</span>
                {pick(camp.role)}
              </p>
            </div>
          </div>
        </>
      )}

      <StackChips items={pick(camp.stack)} />
      <ProjectLinks camp={camp} />
    </article>
  )
}
