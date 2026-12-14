import { useEffect, useRef, useState } from 'react'
import { fullName, person } from '../data/portfolio'
import { useLang } from '../lib/i18n'
import { scrollToTarget } from '../lib/scroll'
import { ridgePath } from '../lib/trail'
import { useReveal } from '../hooks/useReveal'
import { ArrowUp, Check, Copy, GitHub, LinkedIn } from './icons'
import Pill from './Pill'

const RIDGE_BACK = ridgePath(57, { base: 700, amp: 240, steps: 20 })
const RIDGE_FRONT = ridgePath(71, { base: 860, amp: 200, steps: 20 })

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
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[65%] w-full"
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

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-cream/12 pt-7">
          <p className="text-[13px] text-cream/70">
            © {new Date().getFullYear()} {fullName} · {person.alias} · {t.footer}
          </p>
          <Pill as="button" type="button" ghost small icon={<ArrowUp />} onClick={() => scrollToTarget(0)}>
            {t.contact.back}
          </Pill>
        </footer>
      </div>
    </section>
  )
}
