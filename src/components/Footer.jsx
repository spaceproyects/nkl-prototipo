import { Link } from "react-router-dom"
import FAQLink from "./FAQLink"
import logo from "../assets/images/nkl-logo.png"
import { STORE, PAYMENT_METHODS } from "../data/config"
import { BUSINESS } from "../data/legalConfig"

// CONFIRMAR con Nicolás: usuarios reales de Facebook y TikTok.
// El de Instagram se tomó del perfil que compartió (nkl_store.co).
const SOCIALS = [
  {
    name: "Instagram",
    href: "https://instagram.com/nkl_store.co",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1DxcdcqgeN/?mibextid=wwXIfr",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@nkl.luxury",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.46" />
        <path d="M14 3c.3 2.4 2 4.3 4.5 4.7" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${STORE.whatsapp}`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 20l1.1-5.5A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.5 10.5c.3 2.6 2.4 4.7 5 5" />
      </svg>
    ),
  },
]

const CATEGORIES = ["Hombre", "Mujer", "Accesorios"]

function PaymentMethodIcon({ id }) {
  const icon = {
    nequi: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M10 6h4M11 18h2" />
      </>
    ),
    breb: (
      <>
        <path d="M4 8h15l-3-3" />
        <path d="m20 16-3 3H4" />
      </>
    ),
    davivienda: (
      <>
        <path d="m3 9 9-6 9 6" />
        <path d="M5 10h14M6 10v8m4-8v8m4-8v8m4-8v8M3 20h18" />
      </>
    ),
  }[id]

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-amber-400">
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon}
      </svg>
    </span>
  )
}

function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        <div>
          <img src={logo} alt="NKL" className="h-16 w-auto" />
          <p className="mt-4 text-sm text-neutral-300">
            Ropa, gorras y accesorios para hombre y mujer. Envíos a
            toda Colombia.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-lg uppercase tracking-wide text-white">
            Categorías
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-neutral-300">
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  to={`/?categoria=${encodeURIComponent(cat)}#catalogo`}
                  className="transition-colors hover:text-amber-400"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-lg uppercase tracking-wide text-white">
            Contacto
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-neutral-300">
            <li>
              <a
                href={`https://wa.me/${STORE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-amber-400"
              >
                WhatsApp: {STORE.whatsapp.replace(/^57/, "")}
              </a>
            </li>
            <li>Cr 17 Calle 12A esquina, local 106</li>
            <li>Santander de Quilichao, Cauca</li>
          </ul>
        </div>

        <div>
          <p className="font-display text-lg uppercase tracking-wide text-white">
            Métodos de pago
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-neutral-200">
            {PAYMENT_METHODS.map((method) => (
              <li key={method.id} className="flex min-w-0 items-center gap-2">
                <PaymentMethodIcon id={method.id} />
                <span>{method.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-neutral-400">
            Confirmamos por WhatsApp el valor del envío y los datos de pago antes de que transfieras.
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-800 px-6 py-6 text-center sm:px-10">
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-neutral-300">
          <Link to="/politica-de-privacidad" className="underline hover:text-amber-400">
            Política de privacidad
          </Link>
          <Link to="/terminos-y-condiciones" className="underline hover:text-amber-400">
            Términos y condiciones
          </Link>
          <Link to="/politica-de-cookies" className="underline hover:text-amber-400">
            Política de cookies
          </Link>
          <Link to="/politica-de-reembolso" className="underline hover:text-amber-400">
            Política de reembolso
          </Link>
          <FAQLink className="underline hover:text-amber-400">
            Preguntas frecuentes
          </FAQLink>
          <Link to="/nosotros" className="underline hover:text-amber-400">
            Nosotros y el proyecto
          </Link>
        </nav>
        <p className="mt-4 text-xs text-neutral-400">
          {BUSINESS.legalName} — {BUSINESS.brandName} · NIT/CC: {BUSINESS.taxId} · {BUSINESS.address}
        </p>
        <p className="mt-1 text-xs text-neutral-400">
          © {new Date().getFullYear()} {BUSINESS.brandName} — Tu regla, tu estilo.
        </p>
      </div>
    </footer>
  )
}

export default Footer