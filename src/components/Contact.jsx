import { useEffect, useRef, useState } from 'react'
import { fullName, person } from '../data/portfolio'
import { emitEggAction } from '../lib/eggs'
import { useLang } from '../lib/i18n'
import { scrollToTarget } from '../lib/scroll'
import { ridgePath, starField } from '../lib/trail'
import { useReveal } from '../hooks/useReveal'
import { ArrowUp, Check, Copy, GitHub, LinkedIn } from './icons'
import Pill from './Pill'
import PerseidShower from './PerseidShower'
import ShootingStars from './ShootingStars'

const RIDGE_BACK = ridgePath(57, { base: 700, amp: 240, steps: 20 })
const RIDGE_FRONT = ridgePath(71, { base: 860, amp: 200, steps: 20 })
const CONTACT_STARS = starField(37, 45).filter((s) => s.y < 520)

export default function Contact() {
  const { t } = useLang()
  const root = useRef(null)
  const [copied, setCopied] = useState(false)

  useReveal(root)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <section
      ref={root}
      id="contacto"
      aria-labelledby="contacto-title"
      className="relative mx-[7px] mb-[7px] overflow-hidden rounded-[20px] border border-cream/12 bg-surface"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 'var(--star-opacity)' }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g fill="var(--snow)">
          {CONTACT_STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fillOpacity={s.o * 0.72} />
          ))}
        </g>
      </svg>
      <ShootingStars maxY={55} />
      <PerseidShower />
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] w-full"
      >
        <path d={RIDGE_BACK} fill="var(--ridge-mid)" />
        <path d={RIDGE_FRONT} fill="var(--ridge-fore)" />
      </svg>
      <div className="grade" />

      <div className="section relative !pb-16 md:!pb-10">
        <div data-group>
          <span aria-hidden="true" className="mb-4 block h-[3px] w-8 rounded-full bg-ochre" />
          <p className="eyebrow text-ochre">{t.contact.eyebrow}</p>
          <h2 id="contacto-title" className="display display--wrap mt-4 t-6">
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">{t.contact.lead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Pill
              as="button"
              type="button"
              green
              onClick={copyEmail}
              icon={copied ? <Check /> : <Copy />}
              aria-label={`${t.contact.copy}: ${person.email}`}
            >
              {person.email}
            </Pill>
            <span aria-live="polite" className="eyebrow min-w-[5rem]">
              {copied ? <span className="text-ochre">{t.contact.copied}</span> : ''}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Pill href={person.github} external ghost icon={<GitHub />}>
              GitHub
            </Pill>
            <Pill href={person.linkedin} external ghost icon={<LinkedIn />}>
              LinkedIn
            </Pill>
          </div>
        </div>

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/12 pt-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-[13px] text-cream/70">
              © {new Date().getFullYear()} {fullName} · {person.alias} · {t.footer}
            </p>
            <button
              type="button"
              onClick={() => emitEggAction('open-terminal')}
              aria-label="Abrir terminal suito"
              title="suito:~$"
              className="inline-flex min-h-[32px] min-w-[34px] items-center justify-center rounded-lg border border-cream/18 bg-surface-sub/60 px-2 py-1 font-mono text-[12px] text-cream/65 transition-colors hover:border-ochre/65 hover:text-ochre active:scale-95"
            >
              &gt;_
            </button>
          </div>
          <Pill as="button" type="button" ghost small icon={<ArrowUp />} onClick={() => scrollToTarget(0)}>
            {t.contact.back}
          </Pill>
        </footer>
      </div>
    </section>
  )
}
