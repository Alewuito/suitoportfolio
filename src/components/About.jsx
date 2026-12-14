import { useRef } from 'react'
import { about, focus, stats } from '../data/portfolio'
import { useLang } from '../lib/i18n'
import { useReveal } from '../hooks/useReveal'
import { HighlightList } from './Camp'
import SectionHead from './SectionHead'

export default function About() {
  const { t, pick } = useLang()
  const root = useRef(null)

  useReveal(root)

  return (
    <section ref={root} id="sobre-mi" aria-labelledby="sobre-mi-title" className="section">
      <SectionHead title={t.about.title} id="sobre-mi-title" />

      <div data-group className="card-frame mt-10 grid gap-7 p-6 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <div className="flex flex-col justify-center">
          <h3 className="heading-accent t-2 font-bold leading-tight tracking-[-0.015em]">{about.heading}.</h3>
          <p className="eyebrow mt-1.5 text-ochre">{pick(about.subline)}</p>

          <ul className="mt-4 space-y-2.5">
            {pick(about.beats).map((beat) => (
              <li key={beat.lead} className="flex gap-2.5 text-[14.5px] leading-relaxed text-cream/80">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-ochre" />
                <span>
                  <strong className="font-semibold text-cream">{beat.lead}:</strong> {beat.text}
                </span>
              </li>
            ))}
          </ul>

          <ul aria-label={t.about.interests} className="mt-5 flex flex-wrap gap-1.5 border-t border-cream/10 pt-4">
            {pick(about.interests).map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* At-a-glance activity metrics */}
        <dl className="grid grid-cols-2 content-center gap-3 lg:border-l lg:border-cream/12 lg:pl-8">
          {stats.map((item) => (
            <div key={item.value} className="rounded-2xl border border-cream/10 bg-surface-sub px-4 py-3.5">
              <dt className="display t-4 tabular-nums">{item.value}</dt>
              <dd className="mt-1.5 text-[12.5px] leading-snug text-cream/70">{pick(item.label)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <h3 className="eyebrow mt-10">{t.about.focusTitle}</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {focus.map((area, idx) => (
          <li
            key={area.id}
            data-group
            style={{ '--stagger': `${idx * 65}ms` }}
            className="card-frame flex flex-col p-5 sm:p-6"
          >
            <span aria-hidden="true" className="block h-[3px] w-7 rounded-full bg-ochre" />
            <h4 className="display display--wrap mt-3 t-3">{pick(area.label)}</h4>
            <p className="mt-2 text-[14px] leading-snug text-cream/80">{pick(area.text)}</p>
            <HighlightList items={pick(area.evidence)} dotClass="bg-ochre" />
          </li>
        ))}
      </ul>
    </section>
  )
}
