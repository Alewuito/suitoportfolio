import { useMemo, useRef, useState } from 'react'
import { awards, cv, languages } from '../data/portfolio'
import { useLang } from '../lib/i18n'
import { useReveal } from '../hooks/useReveal'
import { AreaTags, ExpandToggle, HighlightList } from './Camp'
import { ArrowUpRight, Check } from './icons'
import SectionHead from './SectionHead'

function firstSentence(text) {
  if (!text) return ''
  const match = text.match(/^.+?[.!?](?:\s|$)/)
  return match ? match[0].trim() : text
}

function Entry({ entry, index }) {
  const { t, pick } = useLang()
  const [expanded, setExpanded] = useState(false)
  const fullSummary = entry.summary ? pick(entry.summary) : ''
  const brief = firstSentence(fullSummary)
  const restSummary = fullSummary.length > brief.length + 4 ? fullSummary.slice(brief.length).trim() : ''
  const bullets = entry.bullets ? pick(entry.bullets) : []
  const hasMore = bullets.length > 0 || restSummary.length > 0
  const detailsId = `cv-entry-${index}`

  return (
    <li className="card-frame flex flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ochre" />
        <span className="eyebrow tabular-nums text-cream">{pick(entry.when)}</span>
        <span aria-hidden="true" className="text-cream/30">·</span>
        <span className="eyebrow text-ochre">{t.cv.types[entry.type]}</span>
        {entry.badge && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-ochre/60 bg-moss/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-ochre">
            {entry.verified && <Check className="h-3 w-3" />}
            {pick(entry.badge)}
          </span>
        )}
      </div>

      <h4 className="mt-2.5 text-[17px] font-bold leading-snug tracking-[-0.01em] text-cream">
        {pick(entry.title)}
      </h4>

      <p className="mt-0.5 text-[13.5px] text-cream/70">
        {pick(entry.subtitle)}
        {entry.tools && <span className="text-cream/45"> · {pick(entry.tools)}</span>}
      </p>

      {brief && (
        <p className={`mt-3 text-[14px] leading-relaxed text-cream-dim ${hasMore ? '' : 'pb-4'}`}>{brief}</p>
      )}

      {hasMore && (
        <div className="pb-4">
          <ExpandToggle open={expanded} onToggle={() => setExpanded((v) => !v)} controlsId={detailsId} />
          <div id={detailsId} className="expand-panel" data-open={expanded}>
            <div className="expand-panel-inner">
              {restSummary && <p className="mt-3 text-[13.5px] leading-relaxed text-cream/75">{restSummary}</p>}
              {bullets.length > 0 && <HighlightList items={bullets} dotClass="bg-ochre" />}
            </div>
          </div>
        </div>
      )}

      {(entry.areas?.length > 0 || entry.repo) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cream/10 pt-3.5">
          <AreaTags ids={entry.areas} />
          {entry.repo && (
            <a
              href={entry.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-auto inline-flex items-center gap-1 text-[12.5px] font-medium text-ochre underline-offset-4 hover:underline"
            >
              {t.route.repo}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </li>
  )
}

const FILTER_KEYS = ['all', 'competition', 'project', 'course']

// Compact, filterable CV: Education + Languages alongside Hackathon Awards,
// followed by a filterable timeline of all 9 competitions, projects and certs.
export default function CV() {
  const { t, pick } = useLang()
  const root = useRef(null)
  const [filter, setFilter] = useState('all')
  const { education, entries } = cv

  useReveal(root)

  const counts = useMemo(
    () => ({
      all: entries.length,
      competition: entries.filter((e) => e.type === 'competition').length,
      project: entries.filter((e) => e.type === 'project').length,
      course: entries.filter((e) => e.type === 'course').length,
    }),
    [entries],
  )

  const visibleEntries = filter === 'all' ? entries : entries.filter((e) => e.type === filter)

  return (
    <section ref={root} id="cv" aria-labelledby="cv-title" className="section">
      <SectionHead eyebrow={t.cv.eyebrow} title={t.cv.title} lead={t.cv.lead} id="cv-title" />

      {/* Top overview: Education + Languages on the left, Hackathon Awards on the right */}
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <article data-group className="card-frame flex flex-col p-6">
          <h3 className="eyebrow">{t.cv.education}</h3>
          <p className="heading-accent mt-3 t-2 font-semibold leading-tight">{pick(education.title)}</p>
          <p className="mt-1.5 text-sm text-cream/70">
            {pick(education.place)} · <span className="tabular-nums">{pick(education.when)}</span>
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {pick(education.concentration).map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-cream/10 pt-4">
            <p className="flex items-start gap-2.5 text-[14px] leading-relaxed text-cream-dim">
              <span aria-hidden="true" className="relative mt-2 flex h-2 w-2 flex-none">
                <span className="absolute inset-0 animate-ping rounded-full bg-moss opacity-60 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-moss" />
              </span>
              <span>{pick(education.availability)}</span>
            </p>
          </div>

          <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-cream/10 pt-4">
            {languages.map((lang) => (
              <div key={pick(lang.name)}>
                <dt className="text-[13px] font-semibold text-cream">{pick(lang.name)}</dt>
                <dd className="mt-0.5 text-[12px] text-cream/65">{pick(lang.level)}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article data-group id="premios" className="card-frame flex flex-col p-6">
          <h3 className="eyebrow">{t.awards.title}</h3>
          <ul className="mt-4 flex flex-1 flex-col justify-between gap-3">
            {awards.map((award) => (
              <li
                key={award.title}
                className="flex items-center justify-between gap-4 rounded-2xl border border-cream/10 bg-surface-sub px-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-snug text-cream">{award.title}</p>
                  <p className="mt-0.5 text-[13px] text-cream/65">
                    {pick(award.detail)} · <span className="tabular-nums">{pick(award.when)}</span>
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-ochre/60 bg-moss/15 px-3 py-1 text-[12px] font-bold tracking-wide text-ochre tabular-nums">
                  {pick(award.rank)}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Filterable timeline of all 9 competitions, projects and certifications */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h3 className="eyebrow">{t.cv.timeline}</h3>
        <div role="group" aria-label={t.cv.filterLabel} className="flex flex-wrap gap-1.5">
          {FILTER_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={filter === key}
              className="chip chip--btn"
            >
              {key === 'all' ? t.cv.all : t.cv.types[key]}
              <span className="opacity-60 tabular-nums">{counts[key]}</span>
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-5 grid gap-4 md:grid-cols-2">
        {visibleEntries.map((entry, i) => (
          <Entry key={`${entry.title?.es ?? entry.title}-${i}`} entry={entry} index={i} />
        ))}
      </ol>
    </section>
  )
}
