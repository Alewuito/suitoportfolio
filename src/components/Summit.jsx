import { useLang } from '../lib/i18n'
import { AreaTags, CampMeta, HighlightList, ProjectLinks, StackChips } from './Camp'

// Summit card: scannable bold-anchored highlights + motto, fitting cleanly in viewport.
export default function Summit({ camp, idPrefix = 'camp' }) {
  const { t, pick } = useLang()
  const titleId = `${idPrefix}-${camp.id}`
  const highlights = camp.highlights ? pick(camp.highlights) : []

  return (
    <article aria-labelledby={titleId} className="card-frame w-full p-5 sm:p-7">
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
      <StackChips items={pick(camp.stack)} />
      <ProjectLinks camp={camp} />
    </article>
  )
}
