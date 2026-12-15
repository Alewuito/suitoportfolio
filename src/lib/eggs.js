import { person } from '../data/portfolio'

const STORAGE_SLOT = 'suito_eggs_v1'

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
const stateListeners = new Set()
const actionListeners = new Set()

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
