import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLang } from '../lib/i18n'
import { scrollToTarget } from '../lib/scroll'
import { useTheme } from '../lib/theme'
import { Moon, Sun } from './icons'

const LINKS = [
  { id: 'inicio', key: 'home' },
  { id: 'ruta', key: 'route' },
  { id: 'mochila', key: 'gear' },
  { id: 'sobre-mi', key: 'about' },
  { id: 'cv', key: 'cv' },
  { id: 'contacto', key: 'contact' },
]

// Responsive floating nav with a GPU-accelerated gliding active pill on desktop
// and a clean single-row menu pill on mobile.
export default function Nav() {
  const { t, lang, setLang } = useLang()
  const { theme, toggleTheme } = useTheme()
  const [current, setCurrent] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const [slider, setSlider] = useState({ x: 0, w: 0, ready: false })
  const mobileWrap = useRef(null)
  const trackRef = useRef(null)
  const linkRefs = useRef({})

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const atTop = () => {
      if (window.scrollY < window.innerHeight * 0.45) setCurrent('inicio')
    }
    window.addEventListener('scroll', atTop, { passive: true })
    atTop()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', atTop)
    }
  }, [lang])

  // Measure active link position for the fluid gliding pill (GPU transform only).
  useLayoutEffect(() => {
    const measure = () => {
      const el = linkRefs.current[current]
      if (!el || !el.offsetWidth) return
      setSlider({ x: el.offsetLeft, w: el.offsetWidth, ready: true })
    }
    measure()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (ro && trackRef.current) ro.observe(trackRef.current)
    document.fonts?.ready.then(measure)
    return () => ro?.disconnect()
  }, [current, lang])

  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (e) => {
      if (mobileWrap.current && !mobileWrap.current.contains(e.target)) setMenuOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const go = (id) => (e) => {
    e.preventDefault()
    setCurrent(id)
    setMenuOpen(false)
    scrollToTarget(id === 'inicio' ? 0 : `#${id}`)
  }

  return (
    <>
      {/* Desktop & tablet centered pill with smooth gliding green indicator */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-[60] hidden justify-center px-3 md:flex">
        <nav
          data-nav
          aria-label={t.nav.label}
          className="nav-pill pointer-events-auto flex items-center gap-1 whitespace-nowrap rounded-full p-1.5 text-[13px] font-medium"
        >
          <div ref={trackRef} className="relative flex items-center gap-0.5">
            <span
              aria-hidden="true"
              className="nav-slider"
              style={{
                width: `${slider.w}px`,
                transform: `translate3d(${slider.x}px, 0, 0)`,
                opacity: slider.ready ? 1 : 0,
              }}
            />
            {LINKS.map((item) => (
              <a
                key={item.id}
                ref={(node) => {
                  linkRefs.current[item.id] = node
                }}
                href={`#${item.id}`}
                onClick={go(item.id)}
                aria-current={current === item.id ? 'true' : undefined}
                className="nav-link nav-link--glider relative z-[1] shrink-0 px-3 py-2"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </div>

          <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-cream/15" />

          <button
            type="button"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label={t.nav.langSwitch}
            className="nav-link flex shrink-0 items-center gap-1 px-2.5 py-2 tracking-wide"
          >
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className={lang === 'es' ? 'text-cream' : 'text-cream/40'}>ES</span>
              <span className="text-cream/30">/</span>
              <span className={lang === 'en' ? 'text-cream' : 'text-cream/40'}>EN</span>
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            title={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            className="nav-link grid h-8 w-8 shrink-0 place-items-center text-cream"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile compact top-right controls + fluid dropdown menu */}
      <div ref={mobileWrap} className="fixed right-3.5 top-3.5 z-[60] md:hidden">
        <div className="nav-pill flex h-9 items-center gap-0.5 rounded-full px-1 text-[11.5px] font-semibold">
          <button
            type="button"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label={t.nav.langSwitch}
            className="nav-link grid h-7 min-w-[2rem] place-items-center px-1.5 text-cream"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            className="nav-link grid h-7 w-7 place-items-center text-cream"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-cream/15" />

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={t.nav.label}
            className={`grid h-7 w-7 place-items-center rounded-full transition-colors ${
              menuOpen ? 'bg-moss text-[#f3f4f0]' : 'text-cream hover:bg-cream/10'
            }`}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <nav aria-label={t.nav.label} className="egg-popover card-frame mt-2 w-48 p-1.5">
            <ul className="space-y-0.5">
              {LINKS.map((item) => {
                const active = current === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-moss text-[#f3f4f0]'
                          : 'text-cream/85 hover:bg-surface-sub hover:text-cream'
                      }`}
                    >
                      <span>{t.nav[item.key]}</span>
                      {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#f3f4f0]" />}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>
    </>
  )
}
