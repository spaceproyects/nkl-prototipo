import { Link } from "react-router-dom"
import { BUSINESS } from "../data/legalConfig"

// Estructura visual compartida por las 4 páginas legales, para que se
// vean consistentes entre sí sin repetir el mismo encabezado en cada una.
function LegalLayout({ title, children }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-amber-400 hover:text-amber-400"
      >
        ← Volver al inicio
      </Link>

      <h1 className="mt-8 font-display text-4xl uppercase text-white sm:text-5xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-neutral-400">
        Última actualización: {BUSINESS.lastUpdated}
      </p>

      <div className="prose-legal mt-8 flex flex-col gap-5 text-base leading-relaxed text-neutral-200">
        {children}
      </div>
    </div>
  )
}

export function LegalH2({ children }) {
  return (
    <h2 className="mt-4 font-display text-2xl uppercase tracking-wide text-white">
      {children}
    </h2>
  )
}

export default LegalLayout