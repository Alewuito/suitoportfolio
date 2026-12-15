import { person } from '../data/portfolio'

const STORAGE_SLOT = 'suito_eggs_v1'
const CTF_HINTS_SLOT = 'suito_ctf_hints_v1'
const CTF_TIER_SLOT = 'suito_ctf_tier_v1'

export const EGG_IDS = ['cabin', 'perseids', 'terminal', 'ctf', 'console']

export const EGGS_META = {
  cabin: {
    id: 'cabin',
    name: { es: 'Mi hogar', en: 'My home' },
    desc: { es: 'Refugio oculto en La ruta', en: 'Hidden refuge on The route' },
    action: 'open-cabin',
  },
  perseids: {
    id: 'perseids',
    name: { es: 'Perseidas', en: 'Perseids' },
    desc: { es: 'Lluvia de estrellas verdes', en: 'Green meteor shower' },
    action: 'trigger-perseids',
  },
  terminal: {
    id: 'terminal',
    name: { es: 'Terminal', en: 'Terminal' },
    desc: { es: 'Consola suito', en: 'suito shell' },
    action: 'open-terminal',
  },
  ctf: {
    id: 'ctf',
    name: { es: 'Bandera CTF', en: 'CTF Flag' },
    desc: { es: 'suito{zero_day_at_3479m}', en: 'suito{zero_day_at_3479m}' },
    action: 'open-terminal',
  },
  console: {
    id: 'console',
    name: { es: 'DevTools', en: 'DevTools' },
    desc: { es: 'Secreto en la consola F12', en: 'Browser console secret' },
    action: null,
  },
}

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_SLOT)
    if (!raw) return new Set()
    const arr = JSON.parse(raw)
    if (!Array.isArray(arr)) return new Set()
    return new Set(arr.filter((id) => EGG_IDS.includes(id)))
  } catch {
    return new Set()
  }
}

let unlocked = loadInitial()
let ctfHintsUsed = loadNumber(CTF_HINTS_SLOT, 0)
let ctfTier = loadNumber(CTF_TIER_SLOT, -1) // -1 locked, 0 clean (green), 1 gold, 2 bronze
const stateListeners = new Set()
const actionListeners = new Set()

function loadNumber(slot, fallback) {
  try {
    const raw = localStorage.getItem(slot)
    if (raw == null) return fallback
    const n = Number(raw)
    return Number.isFinite(n) ? n : fallback
  } catch {
    return fallback
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_SLOT, JSON.stringify([...unlocked]))
  } catch {
    // Ignore private mode / storage quota errors
  }
}

export function getUnlockedEggs() {
  return [...unlocked]
}

export function getCtfHintsUsed() {
  return ctfHintsUsed
}

export function useCtfHint() {
  if (ctfHintsUsed >= 2) return ctfHintsUsed
  ctfHintsUsed += 1
  try {
    localStorage.setItem(CTF_HINTS_SLOT, String(ctfHintsUsed))
  } catch {}
  return ctfHintsUsed
}

export function getCtfTier() {
  if (!unlocked.has('ctf')) return -1
  return ctfTier >= 0 ? ctfTier : 0
}

export function unlockCtf(hintsOverride, allowUpgrade = false) {
  const tier = Math.max(0, Math.min(2, typeof hintsOverride === 'number' ? hintsOverride : ctfHintsUsed))
  const isNew = !unlocked.has('ctf')
  const current = ctfTier >= 0 ? ctfTier : 0
  const upgraded = !isNew && allowUpgrade && tier < current
  if (isNew || upgraded) {
    ctfTier = tier
    try {
      localStorage.setItem(CTF_TIER_SLOT, String(ctfTier))
    } catch {}
    if (isNew) {
      unlocked = new Set([...unlocked, 'ctf'])
      persist()
    }
    const list = [...unlocked]
    stateListeners.forEach((fn) => fn(list, 'ctf'))
  }
  return { isNew, tier: ctfTier >= 0 ? ctfTier : tier }
}

export function unlockEgg(id) {
  if (!EGG_IDS.includes(id)) return false
  const isNew = !unlocked.has(id)
  if (isNew) {
    unlocked = new Set([...unlocked, id])
    persist()
    const list = [...unlocked]
    stateListeners.forEach((fn) => fn(list, id))
  }
  return isNew
}

export function subscribeEggs(fn) {
  stateListeners.add(fn)
  return () => stateListeners.delete(fn)
}

export function emitEggAction(type, payload) {
  actionListeners.forEach((fn) => fn(type, payload))
}

export function onEggAction(fn) {
  actionListeners.add(fn)
  return () => actionListeners.delete(fn)
}

let consoleInitialized = false

// Bonus 5: clean styled DevTools welcome + window.suito() unlock command (0 idle cost).
export function initConsoleEgg() {
  if (consoleInitialized || typeof window === 'undefined') return
  consoleInitialized = true

  const mountain = [
    '          ▲  3.479 m',
    '         / \\',
    '        /   \\   Suito · Alejandro Jiménez González',
    '       /  ·  \\  IA · Blockchain · Ciberseguridad',
    '      /_______\\',
  ].join('\n')

  console.log(
    `%c${mountain}\n%c→ llms.txt: ${window.location.origin}/llms.txt\n→ contacto: ${person.email}\n%c¿Curioseando el código? Ejecuta suito() aquí mismo.`,
    'color:#53a85c;font-weight:700;font-family:ui-monospace,monospace;line-height:1.45',
    'color:#a8a8b0;font-family:ui-monospace,monospace;line-height:1.6',
    'color:#ecece8;background:#215427;padding:3px 8px;border-radius:6px;font-family:ui-monospace,monospace',
  )

  window.suito = () => {
    unlockEgg('console')
    console.log(
      '%c✓ Insignia DevTools desbloqueada · Gravity is my only bug.',
      'color:#6fd17b;font-weight:700;font-size:12px;font-family:ui-monospace,monospace',
    )
    return `Gravity is my only bug · ${person.email}`
  }
}
