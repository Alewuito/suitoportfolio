import { useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { useLang } from './lib/i18n'
import About from './components/About'
import Altimeter from './components/Altimeter'
import Contact from './components/Contact'
import CV from './components/CV'
import Gear from './components/Gear'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Route from './components/Route'

export default function App() {
  const { lang, t } = useLang()

  // Always start cleanly at the top (Hero / Suito) on initial load / reload.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (!window.location.hash) window.scrollTo(0, 0)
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
      <Altimeter />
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
    </>
  )
}
