import { useState } from "react"
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom"
import logo from "../assets/images/nkl-logo.png"
import { useCart } from "../context/CartContext"
import { useFavorites } from "../context/FavoritesContext"
import SearchPanel from "./SearchPanel"

const CATEGORIES = ["Hombre", "Mujer", "Accesorios"]

function Header() {
  const { totalItems } = useCart()
  const { totalFavorites } = useFavorites()
  const location = useLocation()
  const navigate = useNavigate()
  const { pathname } = location
  const [searchParams] = useSearchParams()
  const activeCategory = pathname === "/" ? searchParams.get("categoria") : null
  const saleActive = pathname === "/" && Boolean(searchParams.get("oferta"))
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const openCart = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    navigate("/carrito", {
      state: {
        returnTo: location.state?.returnTo ?? `${location.pathname}${location.search}${location.hash}`,
        returnScrollY: location.state?.returnScrollY ?? window.scrollY,
      },
    })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
      <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-10 sm:py-3">
        <div className="flex items-center gap-2 sm:contents">
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 text-white sm:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>

          <Link to="/" className="flex-none">
            <img src={logo} alt="NKL" className="h-9 w-auto sm:h-14" />
          </Link>
        </div>

        <nav className="hidden gap-6 font-display lg:gap-10 text-xl uppercase tracking-wider sm:flex">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/?categoria=${encodeURIComponent(cat)}#catalogo`}
              className={`transition-colors hover:text-amber-400 ${
                activeCategory === cat ? "text-amber-400" : "text-white"
              }`}
            >
              {cat}
            </Link>
          ))}
          <Link
            to="/?oferta=1#catalogo"
            aria-current={saleActive ? "page" : undefined}
            className={`transition-colors hover:text-amber-400 ${saleActive ? "text-amber-400" : "text-rose-400"}`}
          >
            Ofertas
          </Link>
          <Link
            to="/nosotros"
            className={`transition-colors hover:text-amber-400 ${
              pathname === "/nosotros" ? "text-amber-400" : "text-white"
            }`}
          >
            Nosotros
          </Link>
        </nav>

        <div className="flex items-center gap-0.5 text-white sm:gap-3">
          <button aria-label="Buscar" onClick={() => setSearchOpen(true)} className="flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-neutral-900 hover:text-amber-400 sm:h-14 sm:w-14">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <Link to="/favoritos" aria-label="Favoritos" className="relative flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-neutral-900 hover:text-amber-400 sm:h-14 sm:w-14">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {totalFavorites > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-neutral-950 ring-2 ring-neutral-950">
                {totalFavorites}
              </span>
            )}
          </Link>
          <Link to="/carrito" onClick={openCart} aria-label="Carrito de compras" className="relative flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-neutral-900 hover:text-amber-400 sm:h-14 sm:w-14">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-neutral-950 ring-2 ring-neutral-950">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <nav className="grid grid-cols-2 gap-2 border-t border-neutral-800 px-3 py-3 font-display text-base uppercase tracking-wider sm:hidden">
          <Link to="/?categoria=Hombre#catalogo" onClick={closeMenu} className="rounded-xl bg-neutral-900 px-2 py-3 text-center text-white hover:text-amber-400">Hombre</Link>
          <Link to="/?categoria=Mujer#catalogo" onClick={closeMenu} className="rounded-xl bg-neutral-900 px-2 py-3 text-center text-white hover:text-amber-400">Mujer</Link>
          <Link to="/?categoria=Accesorios#catalogo" onClick={closeMenu} className="rounded-xl bg-neutral-900 px-2 py-3 text-center text-white hover:text-amber-400">Accesorios</Link>
          <Link to="/nosotros" onClick={closeMenu} className="rounded-xl bg-neutral-900 px-2 py-3 text-center text-white hover:text-amber-400">Nosotros</Link>
          <Link to="/?oferta=1#catalogo" onClick={closeMenu} className="col-span-2 rounded-xl bg-rose-500 px-2 py-3 text-center text-white hover:bg-rose-400">🔥 Ofertas</Link>
        </nav>
      )}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </header>
  )
}

export default Header