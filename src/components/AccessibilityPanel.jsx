import { useEffect, useRef, useState } from "react"

// Panel de accesibilidad: botón flotante (encima del de WhatsApp) o atajo
// Alt + A. Cada opción agrega una clase al <html> (ver index.css) y se
// recuerda en este navegador.
const STORAGE_KEY = "nkl-accesibilidad"

const OPTIONS = [
  {
    id: "text-lg",
    group: "vision",
    label: "Texto más grande",
    hint: "Aumenta el tamaño de todas las letras.",
  },
  {
    id: "contrast",
    group: "vision",
    label: "Alto contraste",
    hint: "Textos más blancos, bordes visibles y foco más grueso.",
  },
  {
    id: "readable",
    group: "vision",
    label: "Letra fácil de leer",
    hint: "Letra sencilla con más espacio entre letras y líneas (dislexia).",
  },
  {
    id: "links",
    group: "vision",
    label: "Resaltar enlaces",
    hint: "Subraya y enmarca los enlaces y botones.",
  },
  {
    id: "cursor",
    group: "vision",
    label: "Cursor grande",
    hint: "Puntero del mouse más grande y con borde.",
  },
  {
    id: "speak",
    group: "vision",
    label: "Leer en voz alta",
    hint: "Lee en voz alta lo que señalas con el mouse o el teclado.",
  },
  {
    id: "visual-alerts",
    group: "hearing",
    label: "Avisos visuales y vibración",
    hint: "Cada confirmación hace destellar la pantalla y vibrar el celular.",
  },
  {
    id: "no-motion",
    group: "general",
    label: "Detener animaciones",
    hint: "Quita movimientos y el carrusel automático.",
  },
]

const GROUPS = [
  { id: "vision", title: "Visión" },
  { id: "hearing", title: "Audición" },
  { id: "general", title: "General" },
]

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

// --- Lectura en voz alta -------------------------------------------------
function speak(text) {
  if (!("speechSynthesis" in window) || !text) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text.slice(0, 400))
  utterance.lang = "es-CO"
  utterance.rate = 1
  window.speechSynthesis.speak(utterance)
}

function textFor(el) {
  const target = el.closest(
    "[data-speak], a, button, h1, h2, h3, h4, label, input, select, textarea, p, li, img[alt]"
  )
  if (!target) return { target: null, text: "" }
  if (target.dataset.speak) return { target, text: target.dataset.speak }
  const own = target.getAttribute("aria-label") || target.getAttribute("alt")
  if (own) return { target, text: own }
  if (target.labels?.[0]) return { target, text: target.labels[0].innerText }
  return { target, text: (target.innerText || "").replace(/\s+/g, " ").trim() }
}

function useReadAloud(enabled) {
  useEffect(() => {
    if (!enabled) return
    let lastTarget = null
    let timer = null

    const read = (el, delay) => {
      const { target, text } = textFor(el)
      if (!target || target === lastTarget || !text) return
      lastTarget = target
      clearTimeout(timer)
      timer = setTimeout(() => speak(text), delay)
    }
    const onFocus = (e) => read(e.target, 0)
    const onOver = (e) => read(e.target, 350)

    document.addEventListener("focusin", onFocus)
    document.addEventListener("mouseover", onOver)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("focusin", onFocus)
      document.removeEventListener("mouseover", onOver)
      window.speechSynthesis?.cancel()
    }
  }, [enabled])
}

function AccessibilityPanel() {
  const [settings, setSettings] = useState(loadSettings)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const panelRef = useRef(null)
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window

  // Aplica las clases al <html> y guarda las preferencias.
  useEffect(() => {
    const root = document.documentElement
    OPTIONS.forEach(({ id }) => root.classList.toggle(`a11y-${id}`, !!settings[id]))
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Sin almacenamiento local las opciones igual funcionan en esta visita.
    }
  }, [settings])

  useReadAloud(!!settings.speak)

  // Atajo de teclado Alt + A para abrir/cerrar el panel.
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && (e.key === "a" || e.key === "A")) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Al abrir, el foco entra al panel; Escape lo cierra y devuelve el foco.
  useEffect(() => {
    if (!open) return
    panelRef.current?.querySelector("button, input")?.focus()
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const toggle = (id) => {
    setSettings((s) => {
      const next = { ...s, [id]: !s[id] }
      if (id === "speak" && next.speak) speak("Lectura en voz alta activada.")
      if (id === "visual-alerts" && next[id]) navigator.vibrate?.([120, 60, 120])
      return next
    })
  }

  const activeCount = OPTIONS.filter(({ id }) => settings[id]).length

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="panel-accesibilidad"
        aria-label={`Opciones de accesibilidad (Alt + A)${activeCount ? `, ${activeCount} activas` : ""}`}
        title="Accesibilidad (Alt + A)"
        className="fixed bottom-[calc(4.25rem+var(--buybar,0px)+env(safe-area-inset-bottom))] right-3 z-[95] flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-blue-700 text-white shadow-lg transition-transform hover:scale-105 sm:bottom-[calc(5.5rem+var(--letrero,0px))] sm:right-6 sm:h-14 sm:w-14"
      >
        {/* Símbolo internacional de accesibilidad universal */}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="4" r="2" />
          <path d="M21 9h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
        </svg>
        {activeCount > 0 && (
          <span aria-hidden="true" className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-neutral-950">
            {activeCount}
          </span>
        )}
      </button>

      {open && (
        <div
          id="panel-accesibilidad"
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="titulo-accesibilidad"
          className="fixed bottom-[calc(7.5rem+var(--buybar,0px)+env(safe-area-inset-bottom))] right-3 z-[95] max-h-[min(70vh,calc(100dvh-8.5rem-var(--buybar,0px)))] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border-2 border-amber-400 bg-neutral-950 p-4 text-neutral-100 shadow-2xl sm:bottom-[calc(9.5rem+var(--letrero,0px))] sm:right-6 sm:max-h-[min(70vh,calc(100dvh-10.5rem-var(--letrero,0px)))]"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 id="titulo-accesibilidad" className="text-lg font-bold">Accesibilidad</h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                toggleRef.current?.focus()
              }}
              aria-label="Cerrar panel de accesibilidad"
              className="flex h-9 w-9 items-center justify-center rounded-full text-xl hover:bg-neutral-800"
            >
              ×
            </button>
          </div>

          {GROUPS.map((group) => (
            <fieldset key={group.id} className="mb-3">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-400">
                {group.title}
              </legend>
              <ul className="flex flex-col gap-2">
                {OPTIONS.filter((o) => o.group === group.id).map((option) => {
                  const active = !!settings[option.id]
                  const disabled = option.id === "speak" && !canSpeak
                  return (
                    <li key={option.id}>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={active}
                        disabled={disabled}
                        onClick={() => toggle(option.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border-2 px-3 py-2 text-left transition-colors disabled:opacity-50 ${
                          active
                            ? "border-amber-400 bg-amber-400/10"
                            : "border-neutral-700 hover:border-neutral-400"
                        }`}
                      >
                        {/* Interruptor con forma y texto, no solo color */}
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-6 w-11 shrink-0 items-center rounded-full border-2 px-0.5 ${
                            active ? "justify-end border-amber-400 bg-amber-400" : "justify-start border-neutral-500"
                          }`}
                        >
                          <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${active ? "bg-neutral-950 text-amber-400" : "bg-neutral-400"}`}>
                            {active ? "✓" : ""}
                          </span>
                        </span>
                        <span>
                          <span className="block text-sm font-semibold">
                            {option.label}
                            <span className="ml-1 text-xs font-normal text-neutral-400">
                              {active ? "(activado)" : "(apagado)"}
                            </span>
                          </span>
                          <span className="block text-xs text-neutral-300">
                            {disabled ? "Tu navegador no permite leer en voz alta." : option.hint}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </fieldset>
          ))}

          <button
            type="button"
            onClick={() => setSettings({})}
            disabled={activeCount === 0}
            className="mt-1 w-full rounded-full border border-neutral-600 px-4 py-2 text-sm font-medium hover:border-amber-400 hover:text-amber-400 disabled:opacity-40"
          >
            Restablecer todo
          </button>
          <p className="mt-3 text-xs text-neutral-400">
            Atajo: <kbd className="rounded border border-neutral-600 px-1">Alt</kbd> +{" "}
            <kbd className="rounded border border-neutral-600 px-1">A</kbd> abre o cierra este panel.
          </p>
        </div>
      )}
    </>
  )
}

export default AccessibilityPanel
