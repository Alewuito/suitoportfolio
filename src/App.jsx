import { useCallback, useEffect, useState } from 'react'
import { emitEggAction, initConsoleEgg, onEggAction } from './lib/eggs'
import { ScrollTrigger } from './lib/gsap'
import { useLang } from './lib/i18n'
import About from './components/About'
import Altimeter from './components/Altimeter'
import Contact from './components/Contact'
import CV from './components/CV'
import EasterHud from './components/EasterHud'
import Gear from './components/Gear'
import Hero from './components/Hero'
import Nav from './components/Nav'
import PerseidShower from './components/PerseidShower'
import Route from './components/Route'
import TerminalModal from './components/TerminalModal'

export default function App() {
  const { lang, t } = useLang()
  const [terminalOpen, setTerminalOpen] = useState(false)
  const closeTerminal = useCallback(() => setTerminalOpen(false), [])

  // Always start cleanly at the top (Hero / Suito) on initial load / reload.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (!window.location.hash) window.scrollTo(0, 0)
    try {
      sessionStorage.removeItem('suito-reload-once')
      const url = new URL(window.location.href)
      if (url.searchParams.has('_r')) {
        url.searchParams.delete('_r')
        history.replaceState(null, '', url.pathname + url.search + url.hash)
      }
    } catch {}
    initConsoleEgg()
  }, [])

  // Listen to Easter Egg actions & lightweight keyboard shortcuts (Ctrl+K / ` for terminal, "suito" for Perseids).
  useEffect(() => {
    const offAction = onEggAction((type) => {
      if (type === 'open-terminal') setTerminalOpen(true)
    })

    let typed = ''
    let resetTimer = null
    const onKeyDown = (e) => {
      const tag = e.target?.tagName
      const inField = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((o) => !o)
        return
      }
      if (inField || e.ctrlKey || e.metaKey || e.altKey) return

      if (e.key === '`') {
        e.preventDefault()
        setTerminalOpen((o) => !o)
        return
      }
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-5)
        clearTimeout(resetTimer)
        resetTimer = window.setTimeout(() => (typed = ''), 1800)
        if (typed === 'suito') {
          typed = ''
          emitEggAction('trigger-perseids')
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      offAction()
      clearTimeout(resetTimer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  // Text length changes with the language and once Archivo loads: re-measure ScrollTriggers.
  useEffect(() => {
    ScrollTrigger.refresh()
    let alive = true
    document.fonts?.ready.then(() => {
      if (!alive) return
      ScrollTrigger.refresh()
      if (!window.location.hash && window.scrollY < 40) window.scrollTo(0, 0)
    })
    return () => {
      alive = false
    }
  }, [lang])

  return (
    <>
      <a href="#ruta" className="skip-link">
        {t.skip}
      </a>
      <Nav />
      <EasterHud />
      <Altimeter />
      <PerseidShower fallback />
      <div className="viewport-frame" aria-hidden="true" />

      {/* Remount on language change so triggers re-measure on the new text. */}
      <main key={lang}>
        <Hero />
        <Route />
        <Gear />
        <About />
        <CV />
        <Contact />
      </main>

      {terminalOpen && <TerminalModal onClose={closeTerminal} />}
    </>
  )
}
