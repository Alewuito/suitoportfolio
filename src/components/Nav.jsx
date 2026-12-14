import { useEffect, useState } from 'react'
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

// Floating quick-access nav with Inicio/Home, active section highlight, language switch and light/dark toggle.
export default function Nav() {
  const { t, lang, setLang } = useLang()
  const { theme, toggleTheme } = useTheme()
  const [current, setCurrent] = useState('inicio')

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

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToTarget(id === 'inicio' ? 0 : `#${id}`)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex justify-center px-2 sm:top-4 sm:px-3">
      <nav
        data-nav
        aria-label={t.nav.label}
        className="nav-pill no-scrollbar pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto whitespace-nowrap rounded-full p-1 text-[10.5px] font-medium min-[420px]:text-[11.5px] sm:gap-1 sm:p-1.5 sm:text-[13px]"
      >
        {LINKS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={go(item.id)}
            aria-current={current === item.id ? 'true' : undefined}
            className="nav-link shrink-0 px-[6px] py-1.5 min-[420px]:px-2 sm:px-3 sm:py-2"
          >
            {t.nav[item.key]}
          </a>
        ))}

        <span aria-hidden="true" className="mx-0.5 h-4 w-px shrink-0 bg-cream/15 sm:mx-1" />

        <button
          type="button"
          onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          aria-label={t.nav.langSwitch}
          className="nav-link flex shrink-0 items-center gap-1 px-1.5 py-1.5 tracking-wide sm:px-2.5 sm:py-2"
        >
          <span aria-hidden="true" className="text-cream min-[480px]:hidden">
            {lang === 'es' ? 'EN' : 'ES'}
          </span>
          <span aria-hidden="true" className="hidden items-center gap-1 min-[480px]:flex">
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
          className="nav-link grid h-7 w-7 shrink-0 place-items-center text-cream sm:h-8 sm:w-8"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
        </button>
      </nav>
    </header>
  )
}
