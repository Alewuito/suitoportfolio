import { useState } from 'react'
import { useLang } from '../lib/i18n'
import { AreaTags, CampMeta, ExpandToggle, HighlightList, ProjectLinks, StackChips } from './Camp'

// Summit card: crisp initial summary + motto, with smooth expandable deep-dive highlights.
export default function Summit({ camp, idPrefix = 'camp' }) {
  const { t, pick } = useLang()
  const [expanded, setExpanded] = useState(false)
  const titleId = `${idPrefix}-${camp.id}`
  const detailsId = `${idPrefix}-${camp.id}-details`
  const highlights = camp.highlights ? pick(camp.highlights) : []

  return (
    <article aria-labelledby={titleId} className="card-frame max-h-[82svh] w-full overflow-y-auto p-5 sm:p-7">
      <CampMeta camp={camp} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <h3 id={titleId} className="display t-5">
          {camp.project}
        </h3>
        <AreaTags ids={camp.areas} />
      </div>

      {camp.motto && (
        <blockquote className="mt-2 text-[15px] font-medium italic leading-snug text-cream/85 sm:text-base">
          «{camp.motto}»
        </blockquote>
      )}

      <p className="mt-2.5 text-[14.5px] font-medium leading-snug text-cream/90">{pick(camp.summary ?? camp.pitch)}</p>

      {(highlights.length > 0 || camp.next) && (
        <>
          <ExpandToggle open={expanded} onToggle={() => setExpanded((v) => !v)} controlsId={detailsId} />
          <div id={detailsId} className="expand-panel" data-open={expanded}>
            <div className="expand-panel-inner">
              <HighlightList items={highlights} dotClass="bg-ochre" />
              {camp.next && (
                <p className="mt-3 text-[13px] leading-snug text-cream/75">
                  <span className="eyebrow mr-2 text-ochre">{t.route.whatsNext}</span>
                  {pick(camp.next)}
                </p>
              )}
              <p className="mt-2.5 text-[12.5px] text-cream/65">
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
