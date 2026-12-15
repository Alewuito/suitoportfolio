import { useEffect, useRef, useState } from 'react'
import { camps, fullName, person } from '../data/portfolio'
import { formatAlt } from '../lib/altitude'
import { emitEggAction, getCtfHintsUsed, unlockCtf, unlockEgg, useCtfHint } from '../lib/eggs'
import { useLang } from '../lib/i18n'

// Real CTF flag (encoded in .shadow as Base64)
const REAL_FLAG = 'suito{zero_day_at_3479m}'
const SHADOW_B64 = 'c3VpdG97emVyb19kYXlfYXRfMzQ3OW19'

// Keep CTF solution out of quick chips; include "ctf" rules explainer and "hint".
const QUICK_CMDS = ['help', 'ctf', 'hint', 'whoami', 'ls', 'perseidas', 'hire']

const CTF_RULES = {
  es: [
    '── Mini CTF ─────────────────────────',
    'Objetivo: encuentra la bandera oculta con formato suito{...} dentro de esta terminal y valídala con: submit suito{...}',
    'Pistas: puedes pedir hasta 2 pistas con el comando "hint", pero el color de tu insignia cambiará según las que uses:',
    '  ● Verde  (0 pistas) — resuelto limpio, sin ayuda',
    '  ● Oro    (1 pista)  — resuelto con 1 pista',
    '  ● Bronce (2 pistas) — resuelto con 2 pistas (o atajo)',
  ],
  en: [
    '── Mini CTF ─────────────────────────',
    'Goal: find the hidden flag in suito{...} format inside this shell and submit it with: submit suito{...}',
    'Hints: you can request up to 2 hints with "hint", but your badge color depends on how many you use:',
    '  ● Green  (0 hints) — solved clean, zero help',
    '  ● Gold   (1 hint)  — solved with 1 hint',
    '  ● Bronze (2 hints) — solved with 2 hints (or shortcut)',
  ],
}

const HINTS = {
  es: [
    'Pista 1/2: en Linux, un "ls" normal oculta los archivos que empiezan por punto.',
    'Pista 2/2: el contenido del archivo oculto está codificado en Base64 (puedes decodificarlo aquí con "base64 -d <texto>").',
  ],
  en: [
    'Hint 1/2: in Linux, a plain "ls" hides files whose names start with a dot.',
    'Hint 2/2: the hidden file holds a Base64 string (you can decode it right here with "base64 -d <text>").',
  ],
}

const HELP_TEXT = {
  es: [
    'Comandos:',
    '  ctf              — reglas del mini CTF y colores de insignia',
    '  hint             — pedir una pista (máximo 2; cambia el color)',
    '  whoami           — perfil resumido',
    '  ls [dir]         — listar archivos y campamentos',
    '  cat <archivo>    — leer un archivo',
    '  llms             — enlaces para IAs (llms.txt)',
    '  perseidas        — lluvia de estrellas verdes',
    '  submit <flag>    — validar una bandera CTF',
    '  hire             — copiar correo de contacto',
    '  clear / exit     — limpiar o cerrar terminal',
    '',
    ...CTF_RULES.es,
  ],
  en: [
    'Commands:',
    '  ctf              — mini CTF rules & badge colors',
    '  hint             — request a hint (max 2; changes badge color)',
    '  whoami           — short profile',
    '  ls [dir]         — list files and route camps',
    '  cat <file>       — read a file',
    '  llms             — AI-readable links (llms.txt)',
    '  perseidas        — trigger green meteor shower',
    '  submit <flag>    — validate a CTF flag',
    '  hire             — copy contact email',
    '  clear / exit     — clear or close shell',
    '',
    ...CTF_RULES.en,
  ],
}

// Lazy-loaded SOC / CLI mini terminal with real Linux-style CTF + absurd shortcut (0 KB until triggered).
export default function TerminalModal({ onClose }) {
  const { lang, pick } = useLang()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const [lines, setLines] = useState(() => [
    {
      kind: 'sys',
      text:
        lang === 'en'
          ? 'suito · type "help" or tap a command below.'
          : 'suito · escribe "help" o toca un comando abajo.',
    },
  ])
  const inputRef = useRef(null)
  const outRef = useRef(null)

  useEffect(() => {
    unlockEgg('terminal')
    inputRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    if (outRef.current) outRef.current.scrollTop = outRef.current.scrollHeight
  }, [lines])

  const append = (entries) => setLines((prev) => [...prev, ...entries])

  const runCommand = async (raw) => {
    const cmd = raw.trim()
    if (!cmd) return
    const lower = cmd.toLowerCase()
    const normalized = lower.replace(/\s+/g, '')
    setHistory((h) => [cmd, ...h.slice(0, 19)])
    setHistIdx(-1)
    setInput('')

    if (lower === 'clear' || lower === 'cls') {
      setLines([])
      return
    }
    if (lower === 'exit' || lower === 'quit' || lower === 'q') {
      onClose()
      return
    }

    const next = [{ kind: 'cmd', text: `suito:~$ ${cmd}` }]

    if (lower === 'help' || lower === '?') {
      ;(HELP_TEXT[lang] ?? HELP_TEXT.es).forEach((t) => next.push({ kind: 'out', text: t }))
    } else if (lower === 'ctf' || lower === 'rules' || lower === 'reglas') {
      ;(CTF_RULES[lang] ?? CTF_RULES.es).forEach((t, i) =>
        next.push({ kind: i === 0 ? 'accent' : 'out', text: t }),
      )
    } else if (lower === 'hint' || lower === 'pista') {
      const already = getCtfHintsUsed()
      if (already >= 2) {
        next.push({
          kind: 'sys',
          text:
            lang === 'en'
              ? 'You already used both hints (2/2). Review them above:'
              : 'Ya has usado las 2 pistas máximas (2/2):',
        })
        ;(HINTS[lang] ?? HINTS.es).forEach((h) => next.push({ kind: 'out', text: h }))
      } else {
        const count = useCtfHint()
        const msg = (HINTS[lang] ?? HINTS.es)[count - 1]
        next.push({ kind: 'accent', text: msg })
        next.push({
          kind: 'sys',
          text:
            count === 1
              ? lang === 'en'
                ? 'Note: 1 hint used — your CTF badge will unlock in gold.'
                : 'Aviso: 1 pista usada — tu insignia CTF se desbloqueará en oro.'
              : lang === 'en'
                ? 'Note: 2 hints used — your CTF badge will unlock in bronze.'
                : 'Aviso: 2 pistas usadas — tu insignia CTF se desbloqueará en bronce.',
        })
      }
    } else if (lower === 'whoami') {
      next.push({ kind: 'accent', text: `${person.alias} (${fullName})` })
      next.push({
        kind: 'out',
        text:
          lang === 'en'
            ? 'Software Engineering @ UMA · AI, Blockchain & Cybersecurity · Málaga'
            : 'Ingeniería del Software @ UMA · IA, Blockchain y Ciberseguridad · Málaga',
      })
      next.push({ kind: 'out', text: 'Gravity is my only bug.' })
    } else if (lower === 'ls' || lower === 'dir') {
      next.push({ kind: 'out', text: 'camps/   flag.txt   readme.txt' })
    } else if (lower === 'ls camps' || lower === 'ls camps/' || lower === 'camps') {
      camps.forEach((c) => {
        next.push({
          kind: 'out',
          text: `${String(formatAlt(c.altitude, lang)).padStart(5, ' ')} m  [${c.grade.padEnd(3, ' ')}]  ${c.project} — ${pick(c.camp)}`,
        })
      })
    } else if (/^ls\s+-(?=.*a)[la]+$/i.test(lower) || lower === 'ls -a' || lower === 'ls -la' || lower === 'ls -al') {
      next.push({ kind: 'out', text: 'drwxr-xr-x  suito  camps/' })
      next.push({ kind: 'out', text: '-rw-------  root   flag.txt' })
      next.push({ kind: 'out', text: '-rw-r--r--  suito  readme.txt' })
      next.push({ kind: 'accent', text: '-rw-r--r--  suito  .shadow' })
    } else if (lower === 'cat readme.txt') {
      next.push({
        kind: 'out',
        text:
          lang === 'en'
            ? 'On the mountain, what matters is rarely in plain sight.'
            : 'En la montaña, lo interesante casi nunca está a simple vista.',
      })
    } else if (lower === 'cat flag.txt' || lower === 'cat flag') {
      next.push({
        kind: 'err',
        text:
          lang === 'en'
            ? 'cat: flag.txt: Permission denied. Did you really think it would be that easy?'
            : 'cat: flag.txt: Permission denied. ¿De verdad pensabas que estaría tan fácil?',
      })
    } else if (lower.startsWith('sudo ')) {
      next.push({
        kind: 'err',
        text:
          lang === 'en'
            ? 'visitor is not in the sudoers file. This incident will be reported to the summit.'
            : 'visitor is not in the sudoers file. Este incidente será reportado a la cumbre.',
      })
    } else if (lower === 'cat .shadow') {
      next.push({ kind: 'accent', text: SHADOW_B64 })
      next.push({
        kind: 'sys',
        text: lang === 'en' ? '# looks encoded…' : '# esto viene codificado…',
      })
    } else if (/^base64\s+(-d|--decode)\s+.+/i.test(cmd)) {
      const payload = cmd.replace(/^base64\s+(-d|--decode)\s+/i, '').trim()
      try {
        const decoded = atob(payload)
        next.push({ kind: 'accent', text: decoded })
      } catch {
        next.push({
          kind: 'err',
          text: lang === 'en' ? 'base64: invalid input' : 'base64: entrada no válida',
        })
      }
    } else if (
      normalized === 'suitodesbloquea' ||
      normalized === 'suitounlock' ||
      normalized === 'suitodesbloqueactf' ||
      normalized === 'suitounlockctf'
    ) {
      const { tier } = unlockCtf(2)
      const colorName =
        tier === 0
          ? lang === 'en' ? 'green' : 'verde'
          : tier === 1
            ? lang === 'en' ? 'gold' : 'oro'
            : lang === 'en' ? 'bronze' : 'bronce'
      next.push({
        kind: 'accent',
        text:
          lang === 'en'
            ? `Alright, respect for the audacity… ${REAL_FLAG}`
            : `Bueno, por el morro que le has echado te la doy… ${REAL_FLAG}`,
      })
      next.push({
        kind: 'out',
        text:
          lang === 'en'
            ? `✓ CTF badge unlocked (${colorName}).`
            : `✓ Insignia Bandera CTF desbloqueada (${colorName}).`,
      })
    } else if (lower.startsWith('submit')) {
      const attempt = cmd.slice(6).trim()
      if (!attempt) {
        next.push({ kind: 'out', text: lang === 'en' ? 'Usage: submit suito{...}' : 'Uso: submit suito{...}' })
      } else if (attempt === REAL_FLAG) {
        const { tier } = unlockCtf()
        const tierLabel =
          tier === 0
            ? lang === 'en' ? 'green · 0 hints' : 'verde · 0 pistas'
            : tier === 1
              ? lang === 'en' ? 'gold · 1 hint' : 'oro · 1 pista'
              : lang === 'en' ? 'bronze · 2 hints' : 'bronce · 2 pistas'
        next.push({
          kind: 'accent',
          text:
            lang === 'en'
              ? `✓ Flag captured (${tierLabel}) · Summit security clearance verified.`
              : `✓ Bandera capturada (${tierLabel}) · Acceso a cumbre verificado.`,
        })
      } else {
        next.push({
          kind: 'err',
          text: lang === 'en' ? '✗ Wrong flag. Keep digging.' : '✗ Bandera incorrecta. Sigue buscando.',
        })
      }
    } else if (lower === 'llms' || lower === 'cat llms.txt') {
      next.push({ kind: 'accent', text: `${window.location.origin}/llms.txt` })
      next.push({ kind: 'out', text: `${window.location.origin}/llms-full.md` })
    } else if (lower === 'perseidas' || lower === 'stars' || lower === 'perseids') {
      emitEggAction('trigger-perseids')
      next.push({
        kind: 'accent',
        text:
          lang === 'en'
            ? '★ Perseids launched across the night sky.'
            : '★ Lluvia de Perseidas lanzada sobre el cielo.',
      })
    } else if (lower === 'suito' || lower === 'suito()') {
      unlockEgg('console')
      next.push({
        kind: 'accent',
        text:
          lang === 'en'
            ? '✓ DevTools badge unlocked.'
            : '✓ Insignia DevTools desbloqueada.',
      })
    } else if (lower === 'hire' || lower === 'contact' || lower === 'email') {
      let copied = false
      try {
        await navigator.clipboard.writeText(person.email)
        copied = true
      } catch {
        copied = false
      }
      next.push({
        kind: 'accent',
        text: copied
          ? `${person.email} — ${lang === 'en' ? 'copied to clipboard ✓' : 'copiado al portapapeles ✓'}`
          : `${person.email}`,
      })
    } else {
      next.push({
        kind: 'err',
        text:
          lang === 'en'
            ? `command not found: ${cmd}. Try "help".`
            : `comando no encontrado: ${cmd}. Prueba "help".`,
      })
    }

    append(next)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const idx = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(idx)
      setInput(history[idx])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx <= 0) {
        setHistIdx(-1)
        setInput('')
      } else {
        const idx = histIdx - 1
        setHistIdx(idx)
        setInput(history[idx])
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Terminal suito"
      className="cabin-backdrop fixed inset-0 z-[76] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="cabin-dialog relative flex max-h-[84svh] w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-[#4e9e57]/40 bg-[#111215] text-[#ecece8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Window bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#17181d] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4e9e57]" />
            <span className="font-mono text-[12px] font-semibold tracking-wide text-[#ecece8]/90">
              suito
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close terminal' : 'Cerrar terminal'}
            className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-[#ecece8]/75 transition-colors hover:border-[#4e9e57] hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Output log */}
        <div
          ref={outRef}
          onClick={() => inputRef.current?.focus()}
          className="min-h-[12rem] flex-1 space-y-1.5 overflow-y-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed sm:min-h-[15rem] sm:text-[13px]"
        >
          {lines.map((line, i) => (
            <p
              key={i}
              className={`whitespace-pre-wrap break-words ${
                line.kind === 'cmd'
                  ? 'text-[#ecece8]'
                  : line.kind === 'accent'
                    ? 'font-semibold text-[#64c46f]'
                    : line.kind === 'err'
                      ? 'text-[#e5989b]'
                      : line.kind === 'sys'
                        ? 'text-[#a8a8b0]'
                        : 'text-[#d4d4d8]'
              }`}
            >
              {line.text}
            </p>
          ))}
        </div>

        {/* Quick-tap chips (super handy on mobile) */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-white/8 bg-[#14151a] px-3 py-2">
          {QUICK_CMDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="shrink-0 rounded-full border border-[#4e9e57]/40 bg-[#2d6e35]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#d8f5dc] transition-colors hover:bg-[#2d6e35] hover:text-white"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Prompt input (16px on mobile avoids iOS Safari auto-zoom) */}
        <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 bg-[#0d0e11] px-4 py-2.5">
          <span aria-hidden="true" className="shrink-0 font-mono text-[13px] font-bold text-[#53a85c]">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={lang === 'en' ? 'type a command…' : 'escribe un comando…'}
            className="w-full bg-transparent font-mono text-[16px] text-[#ecece8] placeholder:text-[#71717a] focus:outline-none sm:text-[13.5px]"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-[#2d6e35] px-3 py-1 font-mono text-[11px] font-semibold text-[#f3f4f0] transition-colors hover:bg-[#215427]"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  )
}
