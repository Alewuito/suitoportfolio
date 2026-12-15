import { useRef } from 'react'
import { camps, focus, fullName, person } from '../data/portfolio'
import { altitude } from '../lib/altitude'
import { gsap, ScrollTrigger, MOTION_OK, CINE } from '../lib/gsap'
import { useLang } from '../lib/i18n'
import { scrollToTarget } from '../lib/scroll'
import { useMotion } from '../hooks/useMotion'
import HeroScene from './HeroScene'
import Pill from './Pill'

// The entrance plays once per page load, not again when the language changes.
let introPlayed = false

export default function Hero() {
  const { t, pick } = useLang()
  const root = useRef(null)

  useMotion(
    (mm) => {
      // The altimeter climbs from 0 to base camp while the hero scrolls away.
      mm.add('all', () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom 65%',
          onUpdate: (self) => {
            if (self.isActive || self.progress === 0) altitude.set(self.progress * camps[0].altitude)
          },
        })
      })

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root)

        if (!introPlayed) {
          gsap
            .timeline({ defaults: { ease: 'expo.out' }, onComplete: () => (introPlayed = true) })
            .from(document.querySelector('[data-nav]'), { y: -18, opacity: 0, duration: 0.7 }, 0)
            .from(q('[data-wordmark]'), { yPercent: 12, opacity: 0, duration: 1.1 }, 0.08)
            .from(
              [...q('[data-copy] > *'), document.querySelector('[data-altimeter]')],
              { y: 14, opacity: 0, duration: 0.8, stagger: 0.09 },
              0.35,
            )
            .from(q('[data-peak]'), { yPercent: 3, opacity: 0, duration: 1.2 }, 0)
            .from(q('[data-hero-trail]'), { attr: { 'stroke-dashoffset': 100 }, duration: 1.8, ease: 'power2.inOut' }, 0.3)
            .from(q('[data-hero-camp]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.45, stagger: 0.32 }, 0.65)
            .from(q('[data-hero-flag]'), { scale: 0, transformOrigin: '0% 100%', duration: 0.85, ease: 'back.out(2.6)' }, 1.9)
        }
      })

      // Single scrubbed parallax timeline on desktop only (mobile keeps 0 scroll overhead in Hero).
      mm.add(CINE, () => {
        const q = gsap.utils.selector(root)
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        q('[data-depth]').forEach((layer) => {
          tl.to(layer, { yPercent: parseFloat(layer.dataset.depth) * 48 }, 0)
        })
      })
    },
    root,
  )

  return (
    <section
      ref={root}
      id="inicio"
      className="relative m-[7px] h-[calc(100svh-14px)] min-h-[34rem] overflow-hidden rounded-[20px] bg-surface"
    >
      <HeroScene />
      <div className="grade" />
      <div className="hero-mist" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3.5 px-4 pb-6 sm:gap-5 sm:px-6 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:px-[4vw] lg:pb-[max(3vw,2rem)]">
        <div className="pointer-events-auto z-10 shrink-0">
          <h1 data-wordmark className="wordmark" aria-label={`${person.alias}, ${fullName}`}>
            <span aria-hidden="true">{person.alias}</span>
          </h1>
        </div>

        <div data-copy className="hero-copy pointer-events-auto z-10 w-full max-w-[25rem] lg:ml-auto">
          <p className="heading-accent text-[19px] font-bold leading-tight tracking-[-0.015em] sm:text-[22px]">
            {fullName}
          </p>
          <p className="eyebrow mt-1 text-ochre">{pick(person.location)}</p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-cream/85 sm:text-[15.5px]">{pick(person.tagline)}</p>
          <ul aria-label={t.hero.focusLabel} className="mt-4 flex flex-wrap gap-2">
            {focus.map((area) => (
              <li key={area.id} className="area-tag">
                {pick(area.short)}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <Pill
              href="#ruta"
              green
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget('#ruta')
              }}
            >
              {t.hero.cta}
            </Pill>
          </div>
        </div>
      </div>
    </section>
  )
}
