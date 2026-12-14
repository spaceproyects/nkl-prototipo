import { Link } from "react-router-dom"
import logo from "../assets/images/nkl-logo.png"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

function NotFound() {
  useDocumentTitle("Página no encontrada")

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center">
      <img src={logo} alt="NKL" className="h-20 w-auto opacity-90" />
      <p className="mt-8 font-display text-7xl text-amber-400 sm:text-8xl">404</p>
      <h1 className="mt-4 font-display text-2xl uppercase text-white sm:text-3xl">
        Esta página no existe
      </h1>
      <p className="mt-3 max-w-md text-base text-neutral-300">
        El enlace que seguiste puede estar roto, o la página se movió. Prueba
        volviendo al catálogo.
      </p>
      <Link
        to="/#catalogo"
        className="mt-8 inline-block rounded-full bg-amber-400 px-8 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
      >
        Ir al catálogo
      </Link>
    </div>
  )
}

export default NotFound