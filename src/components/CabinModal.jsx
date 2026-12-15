import { useEffect, useRef, useState } from 'react'
import { useLang } from '../lib/i18n'

const BASE = `${import.meta.env.BASE_URL}refuge/`

const COPY = {
  es: {
    eyebrow: 'Mi hogar',
    title: 'Bocatería Lex Flavia',
    role: 'Diseño & Marketing',
    story: 'Un guiño fuera de ruta al negocio familiar donde me he criado — el sitio donde saco mi lado más creativo.',
    tabs: [
      { id: 'video', label: 'Vídeo-menú' },
      { id: 'vinetas', label: 'Viñetas' },
      { id: 'menu', label: 'Carta' },
    ],
    alts: {
      vinetas: 'Viñetas ilustradas de Bocatería Lex Flavia',
      menu: 'Diseño de la carta de Bocatería Lex Flavia',
    },
    footer: '«Sin postureo, aquí se come de verdad»',
    close: 'Volver',
    closeLabel: 'Cerrar refugio',
  },
  en: {
    eyebrow: 'My home',
    title: 'Bocatería Lex Flavia',
    role: 'Design & Marketing',
    story: 'A quiet detour to the family business where I grew up — the place where my creative side comes out.',
    tabs: [
      { id: 'video', label: 'Video menu' },
      { id: 'vinetas', label: 'Comic strips' },
      { id: 'menu', label: 'Menu' },
    ],
    alts: {
      vinetas: 'Illustrated comic panels for Bocatería Lex Flavia',
      menu: 'Print menu design for Bocatería Lex Flavia',
    },
    footer: '“No pretension, real food here”',
    close: 'Back',
    closeLabel: 'Close refuge',
  },
}

// Lazy-loaded Easter Egg modal opened from the hidden cabin on the mountainside.
export default function CabinModal({ onClose }) {
  const { lang } = useLang()
  const c = COPY[lang] ?? COPY.es
  const [tab, setTab] = useState('video')
  const [zoomMenu, setZoomMenu] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cabin-modal-title"
      className="cabin-backdrop fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="cabin-dialog card-frame relative max-h-[90svh] w-full max-w-2xl overflow-y-auto p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={c.closeLabel}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-cream/15 bg-surface-sub/80 text-cream/80 transition-colors hover:border-ochre/60 hover:text-cream"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Minimal header */}
        <div className="pr-11">
          <p className="eyebrow text-ochre">{c.eyebrow}</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
            <h3 id="cabin-modal-title" className="heading-accent text-xl font-extrabold tracking-tight sm:text-2xl">
              {c.title}
            </h3>
            <span className="area-tag">{c.role}</span>
          </div>
          <p className="mt-2 text-[13.5px] leading-relaxed text-cream-dim">{c.story}</p>
        </div>

        {/* Visual showcase tabs */}
        <div role="tablist" aria-label={c.title} className="mt-4 flex flex-wrap gap-1.5">
          {c.tabs.map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(item.id)
                  setZoomMenu(false)
                }}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  active
                    ? 'bg-moss text-[#f3f4f0]'
                    : 'border border-cream/15 bg-surface-sub/70 text-cream-dim hover:border-ochre/50 hover:text-cream'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Media stage — loads ONLY when this hidden modal is opened */}
        <div className="mt-3 overflow-hidden rounded-2xl border border-cream/12 bg-frame/70">
          {tab === 'video' && (
            <video
              key="video"
              src={`${BASE}menu-preview.mp4`}
              poster={`${BASE}menu-poster.webp`}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="aspect-video w-full bg-[#134622] object-cover"
            />
          )}
          {tab === 'vinetas' && (
            <img
              key="vinetas"
              src={`${BASE}vinetas.webp`}
              alt={c.alts.vinetas}
              loading="lazy"
              className="block w-full bg-[#f7f4ec] object-contain"
            />
          )}
          {tab === 'menu' && (
            <div className="overflow-x-auto bg-[#f7f4ec]">
              <img
                key="menu"
                src={`${BASE}carta-spread.webp`}
                alt={c.alts.menu}
                loading="lazy"
                onClick={() => setZoomMenu((z) => !z)}
                className={`block transition-all duration-200 ${
                  zoomMenu ? 'max-w-none w-[1250px] cursor-zoom-out' : 'w-full cursor-zoom-in'
                }`}
              />
            </div>
          )}
        </div>

        {/* Minimal footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] italic text-cream-dim">{c.footer}</p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-moss px-4 py-1.5 text-[12.5px] font-semibold text-[#f3f4f0] transition-colors hover:bg-[var(--moss-deep)]"
          >
            {c.close}
          </button>
        </div>
      </div>
    </div>
  )
}
